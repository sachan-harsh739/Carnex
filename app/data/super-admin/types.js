/*
 * Shapes of the Super Admin mock data, written as JSDoc types.
 *
 * Why JSDoc and not TypeScript: this project is plain JavaScript (.jsx +
 * jsconfig.json). JSDoc gives the same autocomplete and type hints in VS Code
 * without adding a TypeScript build step. When the real API arrives, make
 * each endpoint return objects with these fields and the pages just work.
 *
 * Colours are kept in the data where the design picks an exact colour per
 * row/state, so the UI stays identical to the design.
 */

/**
 * @typedef {Object} SuperUser
 * @property {string} firstName  "Anitesh"
 * @property {string} initial    avatar letter
 * @property {string} role       "Super admin"
 * @property {string} scope      sidebar badge text after "SUPER ADMIN · "
 */

/**
 * A change waiting for a second Super Admin.
 * @typedef {Object} Approval
 * @property {string} id
 * @property {string} kind        "RULE CHANGE · NOIDA" (Dashboard)
 * @property {string} title       short title (Dashboard)
 * @property {string} by          short requester line (Dashboard)
 * @property {string} auditTitle  long title (Audit page)
 * @property {string} auditBy     long requester line (Audit page)
 */

/**
 * @typedef {Object} Kpi
 * @property {string} l    label
 * @property {string} v    value
 * @property {string} n    note
 * @property {string} nFg  note colour
 */

/**
 * @typedef {Object} RevenueTile
 * @property {string} label
 * @property {string} value
 * @property {string} note
 * @property {"navy"|"alert"} [tone]
 */

/**
 * @typedef {Object} LedgerRow
 * @property {string} id
 * @property {string} dealer
 * @property {number} cars
 * @property {string} fees
 * @property {string} gst
 * @property {string} disputed
 * @property {string} pending
 * @property {"due"|"ok"} pendingTone
 * @property {"remind"|"open"} action
 */

/**
 * @typedef {Object} AuditEntry
 * @property {string} t       time
 * @property {string} actor
 * @property {string} action  e.g. "offer.viewed"
 * @property {string} entity
 * @property {string} detail
 */

/**
 * One row of a rules card (see rules.js for the meaning of each type).
 * @typedef {Object} RuleRow
 * @property {"num"|"range"|"select"|"check"|"chip"|"note"|"payment"|"weights"} type
 * @property {string} [k]        setting key in RULE_DEFAULTS
 * @property {string} [label]
 * @property {string} [unit]
 * @property {string} [prefix]
 * @property {number} [w]        input width (px)
 * @property {string[]} [options]
 * @property {string} [text]
 * @property {string} [bg]
 * @property {string} [fg]
 * @property {"hold"|"direct"} [when]  show only for this payment mode
 * @property {string} [from]
 * @property {string} [to]
 * @property {boolean} [stacked]
 */

/**
 * @typedef {Object} RuleSection
 * @property {string} title
 * @property {RuleRow[]} rows
 */

/**
 * @typedef {Object} PermissionScope
 * @property {{id:string,name:string,people:string,locked?:boolean}[]} roles
 * @property {{group:string,features:{id:string,name:string,note:string,levels:string[]}[]}[]} groups
 * @property {string} note
 */

/**
 * @typedef {Object} TeamMember
 * @property {string} id
 * @property {string} i       avatar letter
 * @property {string} name
 * @property {string} email
 * @property {string} city
 * @property {string} role
 * @property {string} tfa     "On" | "Off"
 * @property {string} seen
 * @property {"Active"|"Invited"} status
 * @property {boolean} [self]
 */

/**
 * @typedef {Object} CityCard
 * @property {string} id
 * @property {string} name
 * @property {string} status
 * @property {"live"|"preparing"|"draft"} tone
 * @property {string} line
 * @property {{dt:string,dd:string}[]} [facts]
 * @property {number} [progress]
 * @property {{t:string,done:boolean}[]} [checklist]
 */

/**
 * @typedef {Object} PincodeRow
 * @property {string} pin
 * @property {string} area
 * @property {number} dealers
 * @property {number} bookings
 * @property {string} coverage
 * @property {"good"|"thin"|"hidden"} tone
 */

/**
 * @typedef {Object} DetectRule
 * @property {string} id
 * @property {string} label
 * @property {string} example
 * @property {boolean} on
 * @property {string} action
 * @property {string} hide
 */

/**
 * @typedef {Object} Conversation
 * @property {string} id
 * @property {string} last
 * @property {string} city
 * @property {string} dealer
 * @property {string} buyer
 * @property {string} ref
 * @property {string} chatId   transcript id in DEALER_CHATS (Admin data)
 * @property {number} messages
 * @property {number} flags
 * @property {string} status
 */

/**
 * @typedef {Object} Template
 * @property {string} id
 * @property {string} status
 * @property {string[]} channels
 * @property {boolean} [pending]
 * @property {string} [purpose]
 * @property {string} [version]
 * @property {string} [next]
 * @property {{id:string,label:string,text:string}[]} [variants]
 * @property {string[]} [vars]
 * @property {{dt:string,dd:string}[]} [meta]
 */

/**
 * @typedef {Object} ConsentPurpose
 * @property {string} id
 * @property {string} note
 * @property {string} sharedWith
 * @property {string} required
 * @property {string} granted
 * @property {string} withdrawn
 * @property {string} notice
 * @property {boolean} [phase2]
 */

/**
 * @typedef {Object} RightsRequest
 * @property {string} id
 * @property {string} kind
 * @property {string} who
 * @property {string} note
 * @property {string} button
 * @property {boolean} [primary]
 * @property {string} done
 */

export {};
