import { P as ProtocolError, T as TimeoutWaitingForResponseErrorCode, c as utf8ToBytes, E as ExternalError, M as MissingRootKeyErrorCode, C as Certificate, l as lookupResultToBuffer, R as RequestStatusResponseStatus, U as UnknownError, d as RequestStatusDoneNoReplyErrorCode, e as RejectError, f as CertifiedRejectErrorCode, g as UNREACHABLE_ERROR, I as InputError, h as InvalidReadStateRequestErrorCode, i as ReadRequestType, k as Principal, m as IDL, n as MissingCanisterIdErrorCode, H as HttpAgent, o as encode, Q as QueryResponseStatus, p as UncertifiedRejectErrorCode, q as isV3ResponseBody, s as isV2ResponseBody, t as UncertifiedRejectUpdateErrorCode, v as UnexpectedErrorCode, w as decode, x as useInternetIdentity, b as useQueryClient, r as reactExports, y as createActorWithConfig, V as Variant, z as Record, A as Service, F as Func, B as Vec, O as Opt, N as Nat, D as Text, G as Null, J as Bool, j as jsxRuntimeExports, K as cn, u as useAuth, a as useNavigate } from "./index-B2WALqV8.js";
import { I as IslamicBorder, C as CrescentMoon } from "./IslamicIcons-8clxouwJ.js";
import { b as useQuery, c as createLucideIcon, a as useStudents, L as Layout, u as ue } from "./useStudents-BMy0DE64.js";
import { B as Button, C as Check, a as Copy, I as Image, D as Download, b as Dialog, c as DialogContent, d as DialogHeader, e as DialogTitle, P as PaymentReminderCard } from "./dialog-8K8b8KhB.js";
import { P as Primitive, L as Label, I as Input, T as Trash2, A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./label-a7ZIC4Ke.js";
import { B as Badge } from "./badge-C0jSHfEG.js";
import { B as Bell } from "./bell-DbZZAzRv.js";
const FIVE_MINUTES_IN_MSEC = 5 * 60 * 1e3;
function defaultStrategy() {
  return chain(conditionalDelay(once(), 1e3), backoff(1e3, 1.2), timeout(FIVE_MINUTES_IN_MSEC));
}
function once() {
  let first = true;
  return async () => {
    if (first) {
      first = false;
      return true;
    }
    return false;
  };
}
function conditionalDelay(condition, timeInMsec) {
  return async (canisterId, requestId, status) => {
    if (await condition(canisterId, requestId, status)) {
      return new Promise((resolve) => setTimeout(resolve, timeInMsec));
    }
  };
}
function timeout(timeInMsec) {
  const end = Date.now() + timeInMsec;
  return async (_canisterId, requestId, status) => {
    if (Date.now() > end) {
      throw ProtocolError.fromCode(new TimeoutWaitingForResponseErrorCode(`Request timed out after ${timeInMsec} msec`, requestId, status));
    }
  };
}
function backoff(startingThrottleInMsec, backoffFactor) {
  let currentThrottling = startingThrottleInMsec;
  return () => new Promise((resolve) => setTimeout(() => {
    currentThrottling *= backoffFactor;
    resolve();
  }, currentThrottling));
}
function chain(...strategies) {
  return async (canisterId, requestId, status) => {
    for (const a of strategies) {
      await a(canisterId, requestId, status);
    }
  };
}
const DEFAULT_POLLING_OPTIONS = {
  preSignReadStateRequest: false
};
function hasProperty(value, property) {
  return Object.prototype.hasOwnProperty.call(value, property);
}
function isObjectWithProperty(value, property) {
  return value !== null && typeof value === "object" && hasProperty(value, property);
}
function hasFunction(value, property) {
  return hasProperty(value, property) && typeof value[property] === "function";
}
function isSignedReadStateRequestWithExpiry(value) {
  return isObjectWithProperty(value, "body") && isObjectWithProperty(value.body, "content") && value.body.content.request_type === ReadRequestType.ReadState && isObjectWithProperty(value.body.content, "ingress_expiry") && typeof value.body.content.ingress_expiry === "object" && value.body.content.ingress_expiry !== null && hasFunction(value.body.content.ingress_expiry, "toHash");
}
async function pollForResponse(agent, canisterId, requestId, options = {}) {
  const path = [utf8ToBytes("request_status"), requestId];
  let state;
  let currentRequest;
  const preSignReadStateRequest = options.preSignReadStateRequest ?? false;
  if (preSignReadStateRequest) {
    currentRequest = await constructRequest({
      paths: [path],
      agent,
      pollingOptions: options
    });
    state = await agent.readState(canisterId, { paths: [path] }, void 0, currentRequest);
  } else {
    state = await agent.readState(canisterId, { paths: [path] });
  }
  if (agent.rootKey == null) {
    throw ExternalError.fromCode(new MissingRootKeyErrorCode());
  }
  const cert = await Certificate.create({
    certificate: state.certificate,
    rootKey: agent.rootKey,
    canisterId,
    blsVerify: options.blsVerify,
    agent
  });
  const maybeBuf = lookupResultToBuffer(cert.lookup_path([...path, utf8ToBytes("status")]));
  let status;
  if (typeof maybeBuf === "undefined") {
    status = RequestStatusResponseStatus.Unknown;
  } else {
    status = new TextDecoder().decode(maybeBuf);
  }
  switch (status) {
    case RequestStatusResponseStatus.Replied: {
      return {
        reply: lookupResultToBuffer(cert.lookup_path([...path, "reply"])),
        certificate: cert
      };
    }
    case RequestStatusResponseStatus.Received:
    case RequestStatusResponseStatus.Unknown:
    case RequestStatusResponseStatus.Processing: {
      const strategy = options.strategy ?? defaultStrategy();
      await strategy(canisterId, requestId, status);
      return pollForResponse(agent, canisterId, requestId, {
        ...options,
        // Pass over either the strategy already provided or the new one created above
        strategy,
        request: currentRequest
      });
    }
    case RequestStatusResponseStatus.Rejected: {
      const rejectCode = new Uint8Array(lookupResultToBuffer(cert.lookup_path([...path, "reject_code"])))[0];
      const rejectMessage = new TextDecoder().decode(lookupResultToBuffer(cert.lookup_path([...path, "reject_message"])));
      const errorCodeBuf = lookupResultToBuffer(cert.lookup_path([...path, "error_code"]));
      const errorCode = errorCodeBuf ? new TextDecoder().decode(errorCodeBuf) : void 0;
      throw RejectError.fromCode(new CertifiedRejectErrorCode(requestId, rejectCode, rejectMessage, errorCode));
    }
    case RequestStatusResponseStatus.Done:
      throw UnknownError.fromCode(new RequestStatusDoneNoReplyErrorCode(requestId));
  }
  throw UNREACHABLE_ERROR;
}
async function constructRequest(options) {
  var _a;
  const { paths, agent, pollingOptions } = options;
  if (pollingOptions.request && isSignedReadStateRequestWithExpiry(pollingOptions.request)) {
    return pollingOptions.request;
  }
  const request = await ((_a = agent.createReadStateRequest) == null ? void 0 : _a.call(agent, {
    paths
  }, void 0));
  if (!isSignedReadStateRequestWithExpiry(request)) {
    throw InputError.fromCode(new InvalidReadStateRequestErrorCode(request));
  }
  return request;
}
const metadataSymbol = Symbol.for("ic-agent-metadata");
class Actor {
  /**
   * Get the Agent class this Actor would call, or undefined if the Actor would use
   * the default agent (global.ic.agent).
   * @param actor The actor to get the agent of.
   */
  static agentOf(actor) {
    return actor[metadataSymbol].config.agent;
  }
  /**
   * Get the interface of an actor, in the form of an instance of a Service.
   * @param actor The actor to get the interface of.
   */
  static interfaceOf(actor) {
    return actor[metadataSymbol].service;
  }
  static canisterIdOf(actor) {
    return Principal.from(actor[metadataSymbol].config.canisterId);
  }
  static createActorClass(interfaceFactory, options) {
    const service = interfaceFactory({ IDL });
    class CanisterActor extends Actor {
      constructor(config) {
        if (!config.canisterId) {
          throw InputError.fromCode(new MissingCanisterIdErrorCode(config.canisterId));
        }
        const canisterId = typeof config.canisterId === "string" ? Principal.fromText(config.canisterId) : config.canisterId;
        super({
          config: {
            ...DEFAULT_ACTOR_CONFIG,
            ...config,
            canisterId
          },
          service
        });
        for (const [methodName, func] of service._fields) {
          if (options == null ? void 0 : options.httpDetails) {
            func.annotations.push(ACTOR_METHOD_WITH_HTTP_DETAILS);
          }
          if (options == null ? void 0 : options.certificate) {
            func.annotations.push(ACTOR_METHOD_WITH_CERTIFICATE);
          }
          this[methodName] = _createActorMethod(this, methodName, func, config.blsVerify);
        }
      }
    }
    return CanisterActor;
  }
  /**
   * Creates an actor with the given interface factory and configuration.
   *
   * The [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package can be used to generate the interface factory for your canister.
   * @param interfaceFactory - the interface factory for the actor, typically generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package
   * @param configuration - the configuration for the actor
   * @returns an actor with the given interface factory and configuration
   * @example
   * Using the interface factory generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package:
   * ```ts
   * import { Actor, HttpAgent } from '@icp-sdk/core/agent';
   * import { Principal } from '@icp-sdk/core/principal';
   * import { idlFactory } from './api/declarations/hello-world.did';
   *
   * const canisterId = Principal.fromText('rrkah-fqaaa-aaaaa-aaaaq-cai');
   *
   * const agent = await HttpAgent.create({
   *   host: 'https://icp-api.io',
   * });
   *
   * const actor = Actor.createActor(idlFactory, {
   *   agent,
   *   canisterId,
   * });
   *
   * const response = await actor.greet('world');
   * console.log(response);
   * ```
   * @example
   * Using the `createActor` wrapper function generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package:
   * ```ts
   * import { HttpAgent } from '@icp-sdk/core/agent';
   * import { Principal } from '@icp-sdk/core/principal';
   * import { createActor } from './api/hello-world';
   *
   * const canisterId = Principal.fromText('rrkah-fqaaa-aaaaa-aaaaq-cai');
   *
   * const agent = await HttpAgent.create({
   *   host: 'https://icp-api.io',
   * });
   *
   * const actor = createActor(canisterId, {
   *   agent,
   * });
   *
   * const response = await actor.greet('world');
   * console.log(response);
   * ```
   */
  static createActor(interfaceFactory, configuration) {
    if (!configuration.canisterId) {
      throw InputError.fromCode(new MissingCanisterIdErrorCode(configuration.canisterId));
    }
    return new (this.createActorClass(interfaceFactory))(configuration);
  }
  /**
   * Returns an actor with methods that return the http response details along with the result
   * @param interfaceFactory - the interface factory for the actor
   * @param configuration - the configuration for the actor
   * @deprecated - use createActor with actorClassOptions instead
   */
  static createActorWithHttpDetails(interfaceFactory, configuration) {
    return new (this.createActorClass(interfaceFactory, { httpDetails: true }))(configuration);
  }
  /**
   * Returns an actor with methods that return the http response details along with the result
   * @param interfaceFactory - the interface factory for the actor
   * @param configuration - the configuration for the actor
   * @param actorClassOptions - options for the actor class extended details to return with the result
   */
  static createActorWithExtendedDetails(interfaceFactory, configuration, actorClassOptions = {
    httpDetails: true,
    certificate: true
  }) {
    return new (this.createActorClass(interfaceFactory, actorClassOptions))(configuration);
  }
  constructor(metadata) {
    this[metadataSymbol] = Object.freeze(metadata);
  }
}
function decodeReturnValue(types, msg) {
  const returnValues = decode(types, msg);
  switch (returnValues.length) {
    case 0:
      return void 0;
    case 1:
      return returnValues[0];
    default:
      return returnValues;
  }
}
const DEFAULT_ACTOR_CONFIG = {
  pollingOptions: DEFAULT_POLLING_OPTIONS
};
const ACTOR_METHOD_WITH_HTTP_DETAILS = "http-details";
const ACTOR_METHOD_WITH_CERTIFICATE = "certificate";
function _createActorMethod(actor, methodName, func, blsVerify) {
  let caller;
  if (func.annotations.includes("query") || func.annotations.includes("composite_query")) {
    caller = async (options, ...args) => {
      var _a, _b;
      options = {
        ...options,
        ...(_b = (_a = actor[metadataSymbol].config).queryTransform) == null ? void 0 : _b.call(_a, methodName, args, {
          ...actor[metadataSymbol].config,
          ...options
        })
      };
      const agent = options.agent || actor[metadataSymbol].config.agent || new HttpAgent();
      const cid = Principal.from(options.canisterId || actor[metadataSymbol].config.canisterId);
      const arg = encode(func.argTypes, args);
      const result = await agent.query(cid, {
        methodName,
        arg,
        effectiveCanisterId: options.effectiveCanisterId
      });
      const httpDetails = {
        ...result.httpDetails,
        requestDetails: result.requestDetails
      };
      switch (result.status) {
        case QueryResponseStatus.Rejected: {
          const uncertifiedRejectErrorCode = new UncertifiedRejectErrorCode(result.requestId, result.reject_code, result.reject_message, result.error_code, result.signatures);
          uncertifiedRejectErrorCode.callContext = {
            canisterId: cid,
            methodName,
            httpDetails
          };
          throw RejectError.fromCode(uncertifiedRejectErrorCode);
        }
        case QueryResponseStatus.Replied:
          return func.annotations.includes(ACTOR_METHOD_WITH_HTTP_DETAILS) ? {
            httpDetails,
            result: decodeReturnValue(func.retTypes, result.reply.arg)
          } : decodeReturnValue(func.retTypes, result.reply.arg);
      }
    };
  } else {
    caller = async (options, ...args) => {
      var _a, _b;
      options = {
        ...options,
        ...(_b = (_a = actor[metadataSymbol].config).callTransform) == null ? void 0 : _b.call(_a, methodName, args, {
          ...actor[metadataSymbol].config,
          ...options
        })
      };
      const agent = options.agent || actor[metadataSymbol].config.agent || HttpAgent.createSync();
      const { canisterId, effectiveCanisterId, pollingOptions } = {
        ...DEFAULT_ACTOR_CONFIG,
        ...actor[metadataSymbol].config,
        ...options
      };
      const cid = Principal.from(canisterId);
      const ecid = effectiveCanisterId !== void 0 ? Principal.from(effectiveCanisterId) : cid;
      const arg = encode(func.argTypes, args);
      const { requestId, response, requestDetails } = await agent.call(cid, {
        methodName,
        arg,
        effectiveCanisterId: ecid,
        nonce: options.nonce
      });
      let reply;
      let certificate;
      if (isV3ResponseBody(response.body)) {
        if (agent.rootKey == null) {
          throw ExternalError.fromCode(new MissingRootKeyErrorCode());
        }
        const cert = response.body.certificate;
        certificate = await Certificate.create({
          certificate: cert,
          rootKey: agent.rootKey,
          canisterId: ecid,
          blsVerify,
          agent
        });
        const path = [utf8ToBytes("request_status"), requestId];
        const status = new TextDecoder().decode(lookupResultToBuffer(certificate.lookup_path([...path, "status"])));
        switch (status) {
          case "replied":
            reply = lookupResultToBuffer(certificate.lookup_path([...path, "reply"]));
            break;
          case "rejected": {
            const rejectCode = new Uint8Array(lookupResultToBuffer(certificate.lookup_path([...path, "reject_code"])))[0];
            const rejectMessage = new TextDecoder().decode(lookupResultToBuffer(certificate.lookup_path([...path, "reject_message"])));
            const error_code_buf = lookupResultToBuffer(certificate.lookup_path([...path, "error_code"]));
            const error_code = error_code_buf ? new TextDecoder().decode(error_code_buf) : void 0;
            const certifiedRejectErrorCode = new CertifiedRejectErrorCode(requestId, rejectCode, rejectMessage, error_code);
            certifiedRejectErrorCode.callContext = {
              canisterId: cid,
              methodName,
              httpDetails: response
            };
            throw RejectError.fromCode(certifiedRejectErrorCode);
          }
        }
      } else if (isV2ResponseBody(response.body)) {
        const { reject_code, reject_message, error_code } = response.body;
        const errorCode = new UncertifiedRejectUpdateErrorCode(requestId, reject_code, reject_message, error_code);
        errorCode.callContext = {
          canisterId: cid,
          methodName,
          httpDetails: response
        };
        throw RejectError.fromCode(errorCode);
      }
      if (response.status === 202) {
        const pollOptions = {
          ...pollingOptions,
          blsVerify
        };
        const response2 = await pollForResponse(agent, ecid, requestId, pollOptions);
        certificate = response2.certificate;
        reply = response2.reply;
      }
      const shouldIncludeHttpDetails = func.annotations.includes(ACTOR_METHOD_WITH_HTTP_DETAILS);
      const shouldIncludeCertificate = func.annotations.includes(ACTOR_METHOD_WITH_CERTIFICATE);
      const httpDetails = { ...response, requestDetails };
      if (reply !== void 0) {
        if (shouldIncludeHttpDetails && shouldIncludeCertificate) {
          return {
            httpDetails,
            certificate,
            result: decodeReturnValue(func.retTypes, reply)
          };
        } else if (shouldIncludeCertificate) {
          return {
            certificate,
            result: decodeReturnValue(func.retTypes, reply)
          };
        } else if (shouldIncludeHttpDetails) {
          return {
            httpDetails,
            result: decodeReturnValue(func.retTypes, reply)
          };
        }
        return decodeReturnValue(func.retTypes, reply);
      } else {
        const errorCode = new UnexpectedErrorCode(`Call was returned undefined. We cannot determine if the call was successful or not. Return types: [${func.retTypes.map((t) => t.display()).join(",")}].`);
        errorCode.callContext = {
          canisterId: cid,
          methodName,
          httpDetails
        };
        throw UnknownError.fromCode(errorCode);
      }
    };
  }
  const handler = (...args) => caller({}, ...args);
  handler.withOptions = (options) => (...args) => caller(options, ...args);
  return handler;
}
function hasAccessControl(actor) {
  return typeof actor === "object" && actor !== null && "_initializeAccessControl" in actor;
}
const ACTOR_QUERY_KEY = "actor";
function useActor(createActor2) {
  const { identity, isAuthenticated } = useInternetIdentity();
  const queryClient = useQueryClient();
  const actorQuery = useQuery({
    queryKey: [ACTOR_QUERY_KEY, identity == null ? void 0 : identity.getPrincipal().toString()],
    queryFn: async () => {
      if (!isAuthenticated) {
        return await createActorWithConfig(createActor2);
      }
      const actorOptions = {
        agentOptions: {
          identity
        }
      };
      const actor = await createActorWithConfig(createActor2, actorOptions);
      if (hasAccessControl(actor)) {
        await actor._initializeAccessControl();
      }
      return actor;
    },
    // Only refetch when identity changes
    staleTime: Number.POSITIVE_INFINITY,
    // This will cause the actor to be recreated when the identity changes
    enabled: true
  });
  reactExports.useEffect(() => {
    if (actorQuery.data) {
      queryClient.invalidateQueries({
        predicate: (query) => {
          return !query.queryKey.includes(ACTOR_QUERY_KEY);
        }
      });
      queryClient.refetchQueries({
        predicate: (query) => {
          return !query.queryKey.includes(ACTOR_QUERY_KEY);
        }
      });
    }
  }, [actorQuery.data, queryClient]);
  return {
    actor: actorQuery.data || null,
    isFetching: actorQuery.isFetching
  };
}
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
];
const Database = createLucideIcon("database", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["path", { d: "m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4", key: "g0fldk" }],
  ["path", { d: "m21 2-9.6 9.6", key: "1j0ho8" }],
  ["circle", { cx: "7.5", cy: "15.5", r: "5.5", key: "yqb3hr" }]
];
const Key = createLucideIcon("key", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
];
const LogOut = createLucideIcon("log-out", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
];
const MessageCircle = createLucideIcon("message-circle", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
const RotateCcw = createLucideIcon("rotate-ccw", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
const StudentId = Nat;
const PaymentStatus = Variant({
  "Paid": Null,
  "Pending": Null
});
const Student = Record({
  "id": StudentId,
  "paymentStatus": PaymentStatus,
  "name": Text,
  "contactNumber": Text,
  "monthlyFee": Nat,
  "houseName": Text,
  "parentName": Text
});
const AttendanceRecord = Record({
  "studentId": StudentId,
  "present": Bool,
  "date": Text
});
const FinanceSummary = Record({
  "totalPaid": Nat,
  "totalExpected": Nat,
  "totalPending": Nat,
  "studentCount": Nat
});
Service({
  "addStudent": Func(
    [Text, Text, Text, Text],
    [Student],
    []
  ),
  "deleteStudent": Func([StudentId], [Bool], []),
  "exportData": Func([], [Text], []),
  "getAttendanceByDate": Func([Text], [Vec(AttendanceRecord)], []),
  "getAttendanceByMonth": Func(
    [Text],
    [Vec(AttendanceRecord)],
    []
  ),
  "getFinanceSummary": Func([], [FinanceSummary], []),
  "getStudent": Func([StudentId], [Opt(Student)], []),
  "getStudents": Func([], [Vec(Student)], []),
  "importData": Func([Text], [Bool], []),
  "markAttendance": Func([Nat, Text, Bool], [], []),
  "resetAllData": Func([], [], []),
  "updatePaymentStatus": Func([StudentId, PaymentStatus], [Bool], []),
  "updatePin": Func([Text, Text], [Bool], []),
  "updateStudent": Func(
    [StudentId, Text, Text, Text, Text],
    [Bool],
    []
  ),
  "verifyPin": Func([Text], [Bool], [])
});
const idlFactory = ({ IDL: IDL2 }) => {
  const StudentId2 = IDL2.Nat;
  const PaymentStatus2 = IDL2.Variant({
    "Paid": IDL2.Null,
    "Pending": IDL2.Null
  });
  const Student2 = IDL2.Record({
    "id": StudentId2,
    "paymentStatus": PaymentStatus2,
    "name": IDL2.Text,
    "contactNumber": IDL2.Text,
    "monthlyFee": IDL2.Nat,
    "houseName": IDL2.Text,
    "parentName": IDL2.Text
  });
  const AttendanceRecord2 = IDL2.Record({
    "studentId": StudentId2,
    "present": IDL2.Bool,
    "date": IDL2.Text
  });
  const FinanceSummary2 = IDL2.Record({
    "totalPaid": IDL2.Nat,
    "totalExpected": IDL2.Nat,
    "totalPending": IDL2.Nat,
    "studentCount": IDL2.Nat
  });
  return IDL2.Service({
    "addStudent": IDL2.Func(
      [IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text],
      [Student2],
      []
    ),
    "deleteStudent": IDL2.Func([StudentId2], [IDL2.Bool], []),
    "exportData": IDL2.Func([], [IDL2.Text], []),
    "getAttendanceByDate": IDL2.Func(
      [IDL2.Text],
      [IDL2.Vec(AttendanceRecord2)],
      []
    ),
    "getAttendanceByMonth": IDL2.Func(
      [IDL2.Text],
      [IDL2.Vec(AttendanceRecord2)],
      []
    ),
    "getFinanceSummary": IDL2.Func([], [FinanceSummary2], []),
    "getStudent": IDL2.Func([StudentId2], [IDL2.Opt(Student2)], []),
    "getStudents": IDL2.Func([], [IDL2.Vec(Student2)], []),
    "importData": IDL2.Func([IDL2.Text], [IDL2.Bool], []),
    "markAttendance": IDL2.Func([IDL2.Nat, IDL2.Text, IDL2.Bool], [], []),
    "resetAllData": IDL2.Func([], [], []),
    "updatePaymentStatus": IDL2.Func(
      [StudentId2, PaymentStatus2],
      [IDL2.Bool],
      []
    ),
    "updatePin": IDL2.Func([IDL2.Text, IDL2.Text], [IDL2.Bool], []),
    "updateStudent": IDL2.Func(
      [StudentId2, IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text],
      [IDL2.Bool],
      []
    ),
    "verifyPin": IDL2.Func([IDL2.Text], [IDL2.Bool], [])
  });
};
class Backend {
  constructor(actor, _uploadFile, _downloadFile, processError) {
    this.actor = actor;
    this._uploadFile = _uploadFile;
    this._downloadFile = _downloadFile;
    this.processError = processError;
  }
  async addStudent(arg0, arg1, arg2, arg3) {
    if (this.processError) {
      try {
        const result = await this.actor.addStudent(arg0, arg1, arg2, arg3);
        return from_candid_Student_n1(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addStudent(arg0, arg1, arg2, arg3);
      return from_candid_Student_n1(this._uploadFile, this._downloadFile, result);
    }
  }
  async deleteStudent(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteStudent(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteStudent(arg0);
      return result;
    }
  }
  async exportData() {
    if (this.processError) {
      try {
        const result = await this.actor.exportData();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.exportData();
      return result;
    }
  }
  async getAttendanceByDate(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getAttendanceByDate(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getAttendanceByDate(arg0);
      return result;
    }
  }
  async getAttendanceByMonth(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getAttendanceByMonth(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getAttendanceByMonth(arg0);
      return result;
    }
  }
  async getFinanceSummary() {
    if (this.processError) {
      try {
        const result = await this.actor.getFinanceSummary();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getFinanceSummary();
      return result;
    }
  }
  async getStudent(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getStudent(arg0);
        return from_candid_opt_n5(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getStudent(arg0);
      return from_candid_opt_n5(this._uploadFile, this._downloadFile, result);
    }
  }
  async getStudents() {
    if (this.processError) {
      try {
        const result = await this.actor.getStudents();
        return from_candid_vec_n6(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getStudents();
      return from_candid_vec_n6(this._uploadFile, this._downloadFile, result);
    }
  }
  async importData(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.importData(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.importData(arg0);
      return result;
    }
  }
  async markAttendance(arg0, arg1, arg2) {
    if (this.processError) {
      try {
        const result = await this.actor.markAttendance(arg0, arg1, arg2);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.markAttendance(arg0, arg1, arg2);
      return result;
    }
  }
  async resetAllData() {
    if (this.processError) {
      try {
        const result = await this.actor.resetAllData();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.resetAllData();
      return result;
    }
  }
  async updatePaymentStatus(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updatePaymentStatus(arg0, to_candid_PaymentStatus_n7(this._uploadFile, this._downloadFile, arg1));
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updatePaymentStatus(arg0, to_candid_PaymentStatus_n7(this._uploadFile, this._downloadFile, arg1));
      return result;
    }
  }
  async updatePin(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updatePin(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updatePin(arg0, arg1);
      return result;
    }
  }
  async updateStudent(arg0, arg1, arg2, arg3, arg4) {
    if (this.processError) {
      try {
        const result = await this.actor.updateStudent(arg0, arg1, arg2, arg3, arg4);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateStudent(arg0, arg1, arg2, arg3, arg4);
      return result;
    }
  }
  async verifyPin(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.verifyPin(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.verifyPin(arg0);
      return result;
    }
  }
}
function from_candid_PaymentStatus_n3(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n4(_uploadFile, _downloadFile, value);
}
function from_candid_Student_n1(_uploadFile, _downloadFile, value) {
  return from_candid_record_n2(_uploadFile, _downloadFile, value);
}
function from_candid_opt_n5(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_Student_n1(_uploadFile, _downloadFile, value[0]);
}
function from_candid_record_n2(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    paymentStatus: from_candid_PaymentStatus_n3(_uploadFile, _downloadFile, value.paymentStatus),
    name: value.name,
    contactNumber: value.contactNumber,
    monthlyFee: value.monthlyFee,
    houseName: value.houseName,
    parentName: value.parentName
  };
}
function from_candid_variant_n4(_uploadFile, _downloadFile, value) {
  return "Paid" in value ? "Paid" : "Pending" in value ? "Pending" : value;
}
function from_candid_vec_n6(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_Student_n1(_uploadFile, _downloadFile, x));
}
function to_candid_PaymentStatus_n7(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n8(_uploadFile, _downloadFile, value);
}
function to_candid_variant_n8(_uploadFile, _downloadFile, value) {
  return value == "Paid" ? {
    Paid: null
  } : value == "Pending" ? {
    Pending: null
  } : value;
}
function createActor(canisterId, _uploadFile, _downloadFile, options = {}) {
  const agent = options.agent || HttpAgent.createSync({
    ...options.agentOptions
  });
  if (options.agent && options.agentOptions) {
    console.warn("Detected both agent and agentOptions passed to createActor. Ignoring agentOptions and proceeding with the provided agent.");
  }
  const actor = Actor.createActor(idlFactory, {
    agent,
    canisterId,
    ...options.actorOptions
  });
  return new Backend(actor, _uploadFile, _downloadFile, options.processError);
}
var NAME = "Separator";
var DEFAULT_ORIENTATION = "horizontal";
var ORIENTATIONS = ["horizontal", "vertical"];
var Separator$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { decorative, orientation: orientationProp = DEFAULT_ORIENTATION, ...domProps } = props;
  const orientation = isValidOrientation(orientationProp) ? orientationProp : DEFAULT_ORIENTATION;
  const ariaOrientation = orientation === "vertical" ? orientation : void 0;
  const semanticProps = decorative ? { role: "none" } : { "aria-orientation": ariaOrientation, role: "separator" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-orientation": orientation,
      ...semanticProps,
      ...domProps,
      ref: forwardedRef
    }
  );
});
Separator$1.displayName = NAME;
function isValidOrientation(orientation) {
  return ORIENTATIONS.includes(orientation);
}
var Root = Separator$1;
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}
function ViberIcon({ size = 12 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "currentColor",
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M11.4 0C5.5 0 1 4.3 1 9.6c0 2.8 1.2 5.3 3.2 7.1v3.8l3.5-1.9c1.1.3 2.4.5 3.7.5 5.9 0 10.4-4.3 10.4-9.6S17.3 0 11.4 0zm1 12.9l-2.5-2.7-4.9 2.7 5.4-5.7 2.5 2.7 4.9-2.7-5.4 5.7z" })
    }
  );
}
const PAYMENT_REMINDER_AR = `بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ

Assalamu Alaikum Wa Rahmatullahi Wa Barakatuh,

This is a kind reminder that the Quran class fee of 250 MVR is pending. We kindly request you to make the payment at your earliest convenience to continue supporting the classes.

Account Name: Saudhulla khatim
Account Number: 7703244990001

If you have already made the payment, please disregard this message.

جَزَاكُمُ اللَّهُ خَيْرًا`;
function SectionHeader({
  icon,
  title,
  color = "primary"
}) {
  const colorMap = {
    primary: "oklch(0.45 0.15 152.5)",
    gold: "oklch(0.73 0.18 85.5)",
    red: "oklch(0.55 0.22 25)"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: colorMap[color] }, children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm", children: title })
  ] });
}
function SettingsPage() {
  const { logout, updatePin } = useAuth();
  const navigate = useNavigate();
  const { actor } = useActor(createActor);
  const { students } = useStudents();
  const pendingStudents = students.filter((s) => s.paymentStatus === "Pending");
  const [oldPin, setOldPin] = reactExports.useState("");
  const [newPin, setNewPin] = reactExports.useState("");
  const [confirmPin, setConfirmPin] = reactExports.useState("");
  const [pinError, setPinError] = reactExports.useState("");
  const [pinLoading, setPinLoading] = reactExports.useState(false);
  const [showReset, setShowReset] = reactExports.useState(false);
  const [resetLoading, setResetLoading] = reactExports.useState(false);
  const [backupLoading, setBackupLoading] = reactExports.useState(false);
  const [restoreLoading, setRestoreLoading] = reactExports.useState(false);
  const fileInputRef = reactExports.useRef(null);
  const [copiedReminder, setCopiedReminder] = reactExports.useState(false);
  const [reminderCardStudent, setReminderCardStudent] = reactExports.useState(null);
  const handleChangePin = async () => {
    setPinError("");
    if (!oldPin || !newPin || !confirmPin) {
      setPinError("All fields are required");
      return;
    }
    if (newPin !== confirmPin) {
      setPinError("New PINs do not match");
      return;
    }
    if (!/^\d{4}$/.test(newPin)) {
      setPinError("PIN must be exactly 4 digits");
      return;
    }
    const localOk = updatePin(oldPin, newPin);
    if (!localOk) {
      setPinError("Current PIN is incorrect");
      return;
    }
    if (actor) {
      setPinLoading(true);
      try {
        await actor.updatePin(oldPin, newPin);
      } catch {
      } finally {
        setPinLoading(false);
      }
    }
    ue.success("PIN updated successfully ✓");
    setOldPin("");
    setNewPin("");
    setConfirmPin("");
  };
  const handleReset = async () => {
    setResetLoading(true);
    try {
      localStorage.removeItem("thaiseerul_students");
      localStorage.removeItem("thaiseerul_attendance");
      localStorage.removeItem("thaiseerul_auth");
      if (actor) {
        await actor.resetAllData();
      }
      ue.success("All data has been reset to default");
    } catch {
      ue.error("Failed to reset data. Please try again.");
    } finally {
      setResetLoading(false);
      setShowReset(false);
    }
  };
  const handleBackup = async () => {
    setBackupLoading(true);
    try {
      let jsonData = "";
      if (actor) {
        jsonData = await actor.exportData();
      } else {
        const studs = localStorage.getItem("thaiseerul_students") ?? "[]";
        const attendance = localStorage.getItem("thaiseerul_attendance") ?? "[]";
        jsonData = JSON.stringify(
          {
            students: JSON.parse(studs),
            attendance: JSON.parse(attendance),
            exportDate: (/* @__PURE__ */ new Date()).toISOString()
          },
          null,
          2
        );
      }
      const blob = new Blob([jsonData], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "thaiseerul-quran-backup.json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      ue.success("Backup downloaded successfully ✓");
    } catch {
      ue.error("Failed to create backup. Please try again.");
    } finally {
      setBackupLoading(false);
    }
  };
  const handleRestoreFile = async (e) => {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    setRestoreLoading(true);
    try {
      const text = await file.text();
      JSON.parse(text);
      if (actor) {
        const ok = await actor.importData(text);
        if (!ok) {
          ue.error("Invalid backup file format.");
          return;
        }
      } else {
        const parsed = JSON.parse(text);
        if (parsed.students) {
          localStorage.setItem(
            "thaiseerul_students",
            JSON.stringify(parsed.students)
          );
        }
        if (parsed.attendance) {
          localStorage.setItem(
            "thaiseerul_attendance",
            JSON.stringify(parsed.attendance)
          );
        }
      }
      ue.success("Data restored successfully ✓");
    } catch {
      ue.error("Invalid backup file. Please select a valid .json file.");
    } finally {
      setRestoreLoading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };
  const handleCopyReminder = async () => {
    try {
      await navigator.clipboard.writeText(PAYMENT_REMINDER_AR);
      setCopiedReminder(true);
      ue.success("Reminder message copied to clipboard");
      setTimeout(() => setCopiedReminder(false), 3e3);
    } catch {
      ue.error("Could not copy text");
    }
  };
  const handleWhatsApp = (contact, _name) => {
    const phone = contact.replace(/\D/g, "");
    const message = encodeURIComponent(PAYMENT_REMINDER_AR);
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
  };
  const handleViber = (contact) => {
    const phone = contact.replace(/\D/g, "");
    const message = encodeURIComponent(PAYMENT_REMINDER_AR);
    window.open(`viber://chat?number=${phone}&text=${message}`, "_blank");
  };
  const handleLogout = () => {
    logout();
    navigate({ to: "/login" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { title: "Settings", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-24 space-y-5 max-w-lg mx-auto w-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl p-4 text-center fade-in",
          style: {
            background: "linear-gradient(135deg, oklch(0.38 0.15 152.5), oklch(0.45 0.15 152.5))"
          },
          "data-ocid": "settings.app_info",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-16 h-16 rounded-full overflow-hidden border-2 mx-auto mb-3",
                style: { borderColor: "oklch(0.73 0.18 85.5 / 0.6)" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: "/assets/images/app-logo.png",
                    alt: "Thaiseerul Quran",
                    className: "w-full h-full object-cover"
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-white text-lg", children: "Thaiseerul Quran" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-body text-white/70 text-sm",
                style: { fontFamily: "'Cairo', serif" },
                children: "تيسير القرآن"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-xs font-body mt-1", children: "Admin Panel · v1.0" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(IslamicBorder, { variant: "full", className: "bg-card fade-in", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", "data-ocid": "settings.owner_info", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SectionHeader,
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4" }),
            title: "Teacher Information",
            color: "gold"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 font-body text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Ahlaam Abdulla" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Contact" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "+960 7922347" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Account Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Saudhulla khatim" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Account No." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground text-xs", children: "7703244990001" })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-xl p-4 card-elevated fade-in",
          style: { animationDelay: "0.05s" },
          "data-ocid": "settings.reminder_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SectionHeader,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-4 h-4" }),
                title: "Payment Reminder",
                color: "gold"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "rounded-lg p-3 mb-3 text-left",
                style: {
                  background: "oklch(0.73 0.18 85.5 / 0.08)",
                  borderLeft: "3px solid oklch(0.73 0.18 85.5)"
                },
                "data-ocid": "settings.reminder_preview",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-foreground leading-relaxed whitespace-pre-line", children: PAYMENT_REMINDER_AR })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "outline",
                className: "w-full gap-2 mb-3",
                onClick: handleCopyReminder,
                "data-ocid": "settings.copy_reminder_button",
                children: [
                  copiedReminder ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 16 }),
                  copiedReminder ? "Copied!" : "Copy Reminder Message"
                ]
              }
            ),
            pendingStudents.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "text-center py-3",
                "data-ocid": "settings.reminder_empty_state",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "🎉 All students have paid this month!" })
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", "data-ocid": "settings.pending_list", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body mb-2", children: [
                "Send reminder to pending students (",
                pendingStudents.length,
                "):"
              ] }),
              pendingStudents.map((student, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center justify-between gap-2 p-2 rounded-lg",
                  style: { background: "oklch(0.55 0.22 25 / 0.05)" },
                  "data-ocid": `settings.pending_student.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body font-semibold text-foreground truncate", children: student.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body truncate", children: student.contact })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Badge,
                        {
                          variant: "outline",
                          className: "text-xs",
                          style: {
                            borderColor: "oklch(0.55 0.22 25 / 0.4)",
                            color: "oklch(0.55 0.22 25)"
                          },
                          children: "Pending"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          type: "button",
                          size: "sm",
                          variant: "outline",
                          className: "gap-1 h-7 px-2 text-xs",
                          style: {
                            borderColor: "oklch(0.45 0.15 152.5 / 0.4)",
                            color: "oklch(0.45 0.15 152.5)"
                          },
                          onClick: () => handleWhatsApp(student.contact, student.name),
                          "data-ocid": `settings.whatsapp_button.${idx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 12 }),
                            "WhatsApp"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          type: "button",
                          size: "sm",
                          variant: "outline",
                          className: "gap-1 h-7 px-2 text-xs text-white border-0",
                          style: { background: "#7360f2" },
                          onClick: () => handleViber(student.contact),
                          "data-ocid": `settings.viber_button.${idx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(ViberIcon, { size: 12 }),
                            "Viber"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          type: "button",
                          size: "sm",
                          variant: "outline",
                          className: "gap-1 h-7 px-2 text-xs",
                          style: {
                            borderColor: "oklch(0.73 0.18 85.5 / 0.4)",
                            color: "oklch(0.55 0.18 85.5)"
                          },
                          onClick: () => setReminderCardStudent(student),
                          "data-ocid": `settings.reminder_image_button.${idx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { size: 12 }),
                            "Image"
                          ]
                        }
                      )
                    ] })
                  ]
                },
                student.id
              ))
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-xl p-4 card-elevated fade-in",
          style: { animationDelay: "0.1s" },
          "data-ocid": "settings.change_pin_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SectionHeader,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Key, { className: "w-4 h-4" }),
                title: "Change PIN"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-body text-xs mb-1 block", children: "Current PIN" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "password",
                    maxLength: 4,
                    placeholder: "••••",
                    value: oldPin,
                    onChange: (e) => {
                      setOldPin(e.target.value);
                      setPinError("");
                    },
                    className: "font-mono tracking-widest",
                    "data-ocid": "settings.current_pin_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-body text-xs mb-1 block", children: "New PIN" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "password",
                    maxLength: 4,
                    placeholder: "••••",
                    value: newPin,
                    onChange: (e) => {
                      setNewPin(e.target.value);
                      setPinError("");
                    },
                    className: "font-mono tracking-widest",
                    "data-ocid": "settings.new_pin_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-body text-xs mb-1 block", children: "Confirm New PIN" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "password",
                    maxLength: 4,
                    placeholder: "••••",
                    value: confirmPin,
                    onChange: (e) => {
                      setConfirmPin(e.target.value);
                      setPinError("");
                    },
                    className: "font-mono tracking-widest",
                    "data-ocid": "settings.confirm_pin_input"
                  }
                )
              ] }),
              pinError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-xs font-body",
                  style: { color: "oklch(0.55 0.22 25)" },
                  "data-ocid": "settings.pin_error_state",
                  children: pinError
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  onClick: handleChangePin,
                  disabled: pinLoading,
                  className: "w-full",
                  style: { background: "oklch(0.45 0.15 152.5)", color: "white" },
                  "data-ocid": "settings.change_pin_button",
                  children: pinLoading ? "Updating…" : "Update PIN"
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-xl p-4 card-elevated fade-in",
          style: { animationDelay: "0.15s" },
          "data-ocid": "settings.data_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SectionHeader,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Database, { className: "w-4 h-4" }),
                title: "Data Management",
                color: "gold"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mb-3", children: "Backup your data regularly. Restoring will overwrite all current records." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  className: "w-full gap-2",
                  onClick: handleBackup,
                  disabled: backupLoading,
                  "data-ocid": "settings.backup_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 16 }),
                    backupLoading ? "Preparing backup…" : "Backup Data"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  className: "w-full gap-2",
                  onClick: () => {
                    var _a;
                    return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                  },
                  disabled: restoreLoading,
                  "data-ocid": "settings.restore_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { size: 16 }),
                    restoreLoading ? "Restoring…" : "Restore Data"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ref: fileInputRef,
                  type: "file",
                  accept: ".json",
                  className: "hidden",
                  onChange: handleRestoreFile,
                  "data-ocid": "settings.restore_file_input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "destructive",
                  className: "w-full gap-2",
                  onClick: () => setShowReset(true),
                  "data-ocid": "settings.reset_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 16 }),
                    "Reset All Data"
                  ]
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-xl p-4 card-elevated fade-in",
          style: { animationDelay: "0.2s" },
          "data-ocid": "settings.about_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SectionHeader,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CrescentMoon, { className: "w-4 h-4" }),
                title: "About",
                color: "gold"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-xs font-body text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "App Version" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: "v1.0.0" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Monthly Fee" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: "250 MVR" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Default PIN" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: "4411" })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "outline",
          className: "w-full gap-2 fade-in",
          style: {
            animationDelay: "0.25s",
            borderColor: "oklch(0.55 0.22 25 / 0.5)",
            color: "oklch(0.55 0.22 25)"
          },
          onClick: handleLogout,
          "data-ocid": "settings.logout_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 16 }),
            "Logout"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground font-body pt-2", children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        ". Built with love using",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "text-primary hover:underline",
            children: "caffeine.ai"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialog, { open: showReset, onOpenChange: setShowReset, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "settings.reset_dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { className: "font-display", children: "Reset All Data?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { className: "font-body", children: "This will delete all student and attendance data and reset PIN to 4411. This action cannot be undone." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "settings.reset_cancel_button", children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          AlertDialogAction,
          {
            onClick: handleReset,
            disabled: resetLoading,
            className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
            "data-ocid": "settings.reset_confirm_button",
            children: resetLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { size: 14, className: "animate-spin" }),
              "Resetting…"
            ] }) : "Reset Everything"
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!reminderCardStudent,
        onOpenChange: (o) => !o && setReminderCardStudent(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "mx-4 rounded-xl max-w-xs",
            "data-ocid": "settings.reminder_card_modal.dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display text-base flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { size: 16, className: "text-primary" }),
                " Reminder Image"
              ] }) }),
              reminderCardStudent && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-auto pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentReminderCard, { studentName: reminderCardStudent.name }) })
            ]
          }
        )
      }
    )
  ] });
}
export {
  SettingsPage
};
