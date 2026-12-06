/*
 * Shapes of the Dealer mock data, written as JSDoc "typedefs".
 *
 * Why JSDoc instead of TypeScript: this project is plain JavaScript
 * (jsconfig.json, .jsx files). JSDoc gives the same editor hints and
 * autocomplete in VS Code without converting the whole project to TS.
 * When the real API arrives, its responses should match these shapes.
 *
 * Nothing is exported at runtime — this file only documents types.
 */

/**
 * @typedef {Object} DealerUser
 * @property {string} firstName
 * @property {string} role         e.g. "Owner", "Sales", "Accounts"
 * @property {string} initial      letter shown in the round avatar
 * @property {string} dealership
 * @property {string} brand
 * @property {string} status       e.g. "Verified · Agreement signed"
 */

/**
 * @typedef {"suv" | "hatch" | "sedan"} CarShape   which CarArt body to draw
 */

/**
 * @typedef {Object} CatalogVariant   one row of the monthly price round
 * @property {string} id
 * @property {CarShape} shape
 * @property {string} color          hex colour for the illustration
 * @property {string} model          e.g. "Creta"
 * @property {string} name           e.g. "Creta SX(O)"
 * @property {string} spec           e.g. "1.5 Turbo · DCT"
 * @property {number} ref            ex-showroom price in rupees
 * @property {number} saved          last month's on-road offer in rupees
 * @property {boolean} listed
 * @property {"In stock" | "In transit" | "To order"} stock
 * @property {number} days           delivery time in days
 * @property {number} [disc]         cash discount
 * @property {string} [special]      special offer text
 * @property {number} [specialWorth]
 * @property {number} [exch]         exchange bonus
 */

/**
 * @typedef {Object} LiveOffer   one row of "Update offers & pricing"
 * @property {string} id
 * @property {CarShape} shape
 * @property {string} color
 * @property {string} name
 * @property {string} spec
 * @property {number} price          current on-road price
 * @property {number} book           booking amount
 * @property {number} vsOctober      + = cheaper than October, − = dearer
 * @property {Array<{type: string, text: string, worth: number}>} offers
 */

/**
 * @typedef {Object} InventoryUnit   one colour of one variant in the yard
 * @property {string} id
 * @property {CarShape} shape
 * @property {string} name
 * @property {string} colour
 * @property {string} sw             swatch hex
 * @property {string} spec
 * @property {number} units
 * @property {string} transit        e.g. "1 · ETA 20 Dec" or "—"
 * @property {number} booked
 * @property {string} yard
 */

/**
 * @typedef {Object} StockCheck   a buyer chose your offer; confirm within 24h
 * @property {string} id
 * @property {string} car
 * @property {CarShape} shape
 * @property {string} color
 * @property {string} buyer          masked name
 * @property {string} req            request id, e.g. "CX-24851"
 * @property {string} price
 * @property {number} book
 * @property {string} at             when the buyer chose it
 * @property {string} due
 * @property {string} left
 * @property {string} del            proposed delivery date
 * @property {string[]} vins         VINs you can reserve
 */

/**
 * @typedef {Object} TrackedBooking   a booking moving through the 9 stages
 * @property {string} id
 * @property {string} car
 * @property {CarShape} shape
 * @property {string} color
 * @property {string} buyer
 * @property {string} bk             booking id
 * @property {string} price
 * @property {number} book
 * @property {number} stage          0–9 (9 = closed)
 * @property {string} del
 * @property {"suv" | "sedan" | "hatch"} seg   decides the platform fee
 * @property {boolean} [inv]         invoice uploaded
 * @property {boolean} [photo]       handover photo uploaded
 * @property {string} [rejected]     admin's re-upload reason
 * @property {string} [closedOn]
 */

/**
 * @typedef {Object} ChatMessage
 * @property {"buyer" | "me"} who
 * @property {string} text
 * @property {string} at
 */

/**
 * @typedef {Object} FeeDeal   one closed deal on "Fees & statements"
 * @property {string} bk
 * @property {string} car
 * @property {string} buyer
 * @property {"suv" | "sedan" | "hatch"} seg
 * @property {string} color
 * @property {Date} del              delivered on
 * @property {Date} paid             fee paid on
 * @property {number} sale           customer invoice value
 * @property {"ok" | "review" | "redo"} s   status
 */

export {};
