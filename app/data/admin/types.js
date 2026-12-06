/*
 * Shapes of the Admin mock data, written as JSDoc types.
 *
 * Why JSDoc and not TypeScript: this project is plain JavaScript (.jsx +
 * jsconfig.json). JSDoc gives the same autocomplete and type hints in VS Code
 * without adding a TypeScript build step. When the real API arrives, make
 * each endpoint return objects with these fields and the pages just work.
 *
 * Colours are kept in the data where the design picks an exact colour per
 * row/state, so the UI stays pixel-identical to the design.
 */

/**
 * @typedef {Object} AdminUser
 * @property {string} firstName    "Kunal"
 * @property {string} fullName     "Kunal Sharma"
 * @property {string} initial      "K" (avatar letter)
 * @property {string} role         "Ops admin"
 * @property {string} city         "NOIDA" (sidebar badge)
 */

/**
 * "Right now · needs action" card on the dashboard.
 * @typedef {Object} NowCard
 * @property {string} label
 * @property {string} value
 * @property {string} note
 * @property {string} href      page that handles it
 * @property {string} border    card border colour
 * @property {string} noteFg    note text colour
 */

/**
 * Figures for one dashboard period (Today / This week / This month).
 * @typedef {Object} PeriodStats
 * @property {string} cap        section caption
 * @property {string} gmv        "₹14.2 Cr"
 * @property {string} gmvNote
 * @property {number} chosen     offers chosen
 * @property {number} booked     bookings paid
 * @property {number} del        cars delivered
 * @property {string} fees       platform fees earned
 * @property {string} save       median buyer saving
 * @property {string} ot         on-time delivery %
 */

/**
 * One row of the dashboard action queue.
 * @typedef {Object} QueueItem
 * @property {string} title
 * @property {string} note
 * @property {string} due
 * @property {string} href
 * @property {"red"|"orange"|"grey"} tone
 */

/**
 * @typedef {"open"|"pay"|"paid"|"na"|"missed"|"exp"} RequestCategory
 *   open   stock check open (dealer has 24h)
 *   pay    stock confirmed, buyer has 48h to pay
 *   paid   booking amount received
 *   na     dealer declined
 *   missed dealer didn't reply in 24h
 *   exp    buyer didn't pay in 48h
 */

/**
 * A buyer request (A4 · Stock checks & requests).
 * @typedef {Object} StockRequest
 * @property {string} id            "CX-24851"
 * @property {string} date          "22 Nov"
 * @property {{name:string, phone:string, area:string}} buyer
 * @property {string} car
 * @property {string} dealer
 * @property {number} price         chosen on-road offer (₹)
 * @property {number} book          booking amount set by dealer (₹)
 * @property {RequestCategory} cat
 * @property {string} extra         short status on the right ("19h left")
 * @property {string} next          next action label (button or note)
 * @property {string} href          where the button goes ("" = note only)
 * @property {number} hrs           hours left on the live timer
 * @property {number} age           days since the request (for "Newest first")
 */

/**
 * A delivered booking waiting for close-out verification (A5).
 * @typedef {Object} CloseOut
 * @property {string} id
 * @property {string} car
 * @property {string} buyer
 * @property {string} dealer
 * @property {string} del
 * @property {string} sub
 * @property {string} fee
 * @property {string} feeRef
 * @property {string} inv
 * @property {string} invAmt
 * @property {string} quote
 * @property {string} photo
 * @property {{t:string, ok:boolean}[]} checks
 */

/**
 * @typedef {Object} BookingRow
 * @property {string} id
 * @property {string} [idNote]
 * @property {string} buyer
 * @property {string} dealer
 * @property {string} car
 * @property {number} book
 * @property {string} payment
 * @property {string} state
 * @property {"grey"|"peach"|"red"|"blue"} stateTone
 * @property {string} filter       which "All states" option it belongs to
 * @property {string} delivery
 */

/**
 * @typedef {Object} CatalogVariant
 * @property {string} name
 * @property {string} spec
 * @property {number} price        current reference ex-showroom (₹)
 * @property {number} next         new price after the change (0 = no change)
 * @property {number} offers       live dealer offers
 */

/**
 * @typedef {Object} CatalogModel
 * @property {string} id
 * @property {string} name
 * @property {string} body
 * @property {"suv"|"hatch"|"sedan"} shape
 * @property {string} color
 * @property {number} count
 * @property {string} photos
 * @property {string} spin
 * @property {number} colours
 * @property {string} [from]       date the manufacturer price change starts
 * @property {number} [offerCount]
 * @property {CatalogVariant[]} variants
 */

/**
 * @typedef {"live"|"held"|"paused"|"hidden"} OfferStatus
 */

/**
 * @typedef {Object} DealerOffer
 * @property {string} car
 * @property {string} spec
 * @property {number} price
 * @property {number} book
 * @property {number} ch           change vs November (₹, negative = cheaper)
 * @property {string} stock
 * @property {OfferStatus} status
 * @property {string} extras
 * @property {string} note
 */

/**
 * A dealer in the directory (A6).
 * @typedef {Object} Dealer
 * @property {string} id
 * @property {string} name
 * @property {string} addr
 * @property {string} sub
 * @property {string} group
 * @property {string} reply        stock reply rate
 * @property {number} bookings     last 90 days
 * @property {string} rel          reliability
 * @property {string} rating
 * @property {string} fee
 * @property {string} feeFg
 * @property {[string,string,string]} st   [label, bg, fg]
 * @property {[string,string]} av          avatar [bg, fg]
 * @property {string} conv
 * @property {DealerOffer[]} offers
 */

/**
 * @typedef {Object} ChatMessage
 * @property {"Buyer"|"Dealer"} w
 * @property {string} t
 * @property {string} at
 */

/**
 * A buyer ↔ dealer chat the admin can read (A6 · Chats tab).
 * @typedef {Object} DealerChat
 * @property {string} id
 * @property {string} dealerId
 * @property {string} mask         what the buyer sees instead of the name
 * @property {string} buyer
 * @property {string} req
 * @property {string} stage
 * @property {string} at
 * @property {ChatMessage[]} msgs
 */

/**
 * @typedef {"ok"|"review"|"rejected"|"missing"} DocStatus
 */

/**
 * A new dealer waiting for document verification (A2 + Dealers drawer).
 * @typedef {Object} PendingDealer
 * @property {string} id
 * @property {string} name
 * @property {string} kind
 * @property {string} applied
 * @property {string} addr
 * @property {string} legal
 * @property {string} gstin
 * @property {string} pan
 * @property {string} owner
 * @property {string} area
 * @property {string} group
 * @property {string} brand
 * @property {string[]} staff
 * @property {Record<string, DocStatus>} docs
 */

/**
 * @typedef {"urgent"|"high"|"medium"|"low"} TicketPriority
 */

/**
 * @typedef {Object} Ticket
 * @property {string} id
 * @property {string} cust          customer id
 * @property {string} subject
 * @property {TicketPriority} pr
 * @property {string} status        "Open" | "Waiting on dealer" | "Resolved" | "Escalated"
 * @property {number|null} sla      hours left (negative = overdue, null = closed)
 * @property {string} meta
 * @property {string} bk            linked booking ("" = none)
 * @property {{w:"c"|"a"|"n"|"d", who:string, at:string, t:string}[]} msgs
 *   w: c = customer, a = admin (you), n = internal note, d = dealer
 */

/**
 * @typedef {Object} TicketCustomer
 * @property {string} id
 * @property {string} name
 * @property {string} init
 * @property {string} phone
 * @property {string} email
 * @property {string} city
 * @property {string} addr
 * @property {string} bookings
 */

export {};
