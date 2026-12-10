import type { LegalDocumentData } from "@/components/ui/legal-document-section";
import {
  ADDRESS_TEXT,
  ADDRESS_URL,
  SHORT_ADDRESS_TEXT,
} from "@/data/privacy-policy";

export const termsAndConditionsData: LegalDocumentData = {
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Terms and Conditions" },
  ],
  eyebrow: "Terms of Trade",
  icon: "document",
  title: "Terms and Conditions",
  subtitle: "These are the terms and conditions under which we trade.",
  contact: {
    email: "info@pupexports.com",
    phone: "7410010007",
    phoneHref: "tel:+917410010007",
    addressText: ADDRESS_TEXT,
    shortAddressText: SHORT_ADDRESS_TEXT,
    addressUrl: ADDRESS_URL,
  },
  introParagraphs: [
    "These are the terms and conditions under which we trade.",
  ],
  sections: [
    {
      id: "definitions",
      title: "1. Definitions",
      paragraphs: [
        "\u201cThe Company\u201d means PUP EXPORTS PRIVATE LIMITED. \u201cThe Customer\u201d means the person or entity placing the order in respect of the goods. \u201cContract\u201d means the Contract between the Company and the Customer. \u201cGoods\u201d means the products sold and listed on the Company\u2019s invoice and or sales order.",
      ],
    },
    {
      id: "general-application",
      title: "2. General Application",
      paragraphs: [
        "Orders for the goods are only accepted on these conditions, unless expressly agreed otherwise in writing by the Company. A fully authorised Purchase Order including prices must be sent by the Customer to the Company before any work on the Goods can be commenced.",
      ],
      clauses: [
        {
          label: "a)",
          text: "These Conditions apply to the Contract to the exclusion of any other terms that the Customer seeks to impose or incorporate or imply by trade, custom, practice or in the course of dealing.",
        },
        {
          label: "b)",
          text: "The Purchase Order constitutes an offer by the Customer to purchase Goods in accordance with these Terms and Conditions. The Customer is responsible for ensuring that the terms of the Purchase Order are complete and accurate.",
        },
        {
          label: "c)",
          text: "The Purchase Order shall only be deemed to be accepted when the Company issues a written acceptance of the Purchase Order, at which point the Contract shall come into existence.",
        },
        {
          label: "d)",
          text: "Any samples, drawings, description, web site images or advertising produced by the Company, either by web-based platform or hard copy are produced for the sole purpose of approximate visualisation of the colour and format of the Goods and shall not form part of the Contract nor have any other legal or contractual force. Note that due to reproduction and printing process used some colours may show variation and no guarantees can be provided by the Company. Variation at all times is to the extent permissible by law, notwithstanding any other terms and conditions. If colour is critical a sample swatch must be requested, material batches can vary and are not always consistent across batches.",
        },
        {
          label: "e)",
          text: "A quotation for the Goods given by the Company shall not constitute an offer. A quotation for the Goods shall be valid for the period of time that has been stated and will not in any event exceed 20 business days from date of issue.",
        },
      ],
    },
    {
      id: "goods",
      title: "3. Goods",
      paragraphs: [
        "Goods are described in the Company\u2019s brochure and website. The Company reserves the right to amend the specification of the Goods if required by any statutory or regulatory requirements without notice to the Customer and to substitute the Goods the Customer has ordered with an item comparable to that ordered.",
      ],
    },
    {
      id: "quotations-and-prices",
      title: "4. Quotations and Prices",
      clauses: [
        {
          label: "a)",
          text: "The price for the Goods shall be the price at the date of dispatch. All prices are in Pound Sterling only.",
        },
        {
          label: "b)",
          text: "Prices are quoted exclusive of GST which will be charged at the rate ruling at the date of despatch.",
        },
        {
          label: "c)",
          text: "Prices are quoted exclusive of carriage charges unless agreed in writing between the Company and the Customer.",
        },
        {
          label: "d)",
          text: "Tooling, whether charged for separately or included in the quoted price remain the property of the Company unless otherwise agreed in writing between the Company and the Customer.",
        },
        {
          label: "e)",
          text: "All order quantities are subject to plus or minus 5% in accordance with standard industry guidelines. Overs will be charged, \u2018unders\u2019 will be credited pro rata.",
        },
      ],
    },
    {
      id: "logo-blocking-dies-and-artwork",
      title: "5. Logo Blocking Dies and Artwork",
      clauses: [
        {
          label: "a)",
          text: "Logo Blocking Dies are retained for a maximum of three years from date of last production. After this time dies will be destroyed. New dies shall be required for subsequent orders.",
        },
        {
          label: "b)",
          text: "Customer supplied blocking dies will be accepted but must be deep etched and supplied with a hi-res pdf positional guide, a set up charge will be applicable.",
        },
        {
          label: "c)",
          text: "It is the responsibility of the Customer to ensure that they have the legal right to use in any way artwork provided to the Company.",
        },
        {
          label: "d)",
          text: "Artwork should be supplied in print ready digital format as outlined in our artwork specification guide available directly from the Company. Colour artwork will be printed in CMYK and should be supplied by the Customer in that format. Any artwork amendments or artwork setting the Company is required to do on behalf of the customer will be charged for accordingly.",
        },
        {
          label: "e)",
          text: "Artwork approvals to the Company by the Customer must be given in good faith, in writing and duly signed off. The signee agrees that they have the authority of the Customer to perform such signing and has the authority of the Customer to authorise the Order to proceed to production.",
        },
        {
          label: "f)",
          text: "Once authorisation and approval to proceed to production has been given no further amendment may be made to the product without written request and written acceptance and the full understanding that this will have implications on cost and lead time.",
        },
        {
          label: "g)",
          text: "Late approval of Artwork will result in a delay to any agreed delivery dates.",
        },
        {
          label: "h)",
          text: "Foil blocking and debossing are manual processes and as such, positions of the branding, are approximate but within a reasonable tolerance.",
        },
      ],
    },
    {
      id: "instalment",
      title: "6. Instalment",
      clauses: [
        {
          label: "a)",
          text: "Unless otherwise agreed in writing between the Company and the Customer, the Company has the right to make delivery in instalments and to invoice such deliveries separately.",
        },
      ],
    },
    {
      id: "settlement-terms",
      title: "7. Settlement Terms",
      clauses: [
        {
          label: "a)",
          text: "The first three Orders are accepted on strict proforma invoice basis after which application for credit facilities can be made. In all cases a Company Registration number must be provided.",
        },
        {
          label: "b)",
          text: "We advise all distributors that bespoke orders will require a pro-forma deposit to be paid prior to bulk production commencing of 50% of the total ex vat order value, this includes clients with credit accounts. The remaining amount will be due within an agreed time frame such that final payment must be made no later than 30 days from shipment of order. Lead times quoted are approximate and from final approval, subject to all raw materials being available at point of order.",
        },
        {
          label: "c)",
          text: "Due to extreme fluctuations in the costs of raw materials, shipping and exchange rates, quotes for all orders are valid for 3 working days and will be requoted at point of order. Where further large increases occur during production an additional shipping or air freight charge may be levied before despatch; we will try to avoid this situation occurring, but we reserve the right to implement this if necessary.",
        },
        {
          label: "d)",
          text: "Credit facilities, where offered, are strictly 30 days from date of invoice unless otherwise agreed in writing between the Company and the Customer.",
        },
        {
          label: "e)",
          text: "Overdue accounts 60 days plus will be charged at a rate of 5% above base rate compounded monthly.",
        },
        {
          label: "f)",
          text: "Prompt payment on due date is the essence of the Contract.",
        },
        {
          label: "g)",
          text: "The Customer cannot delay or refuse or otherwise withhold any payment due for reason of alleged defects the Company undertakes to remedy.",
        },
      ],
    },
    {
      id: "delivery",
      title: "8. Delivery",
      clauses: [
        {
          label: "a)",
          text: "Delivery shall be completed when the Goods are dispatched from our premises or to the Customer\u2019s order.",
        },
        {
          label: "b)",
          text: "Goods must be examined on arrival and any damage in transit, mis-delivery or quantity discrepancy must be notified in writing to the Company within 3 working days. The Customer must also notify the Company in writing regarding non-delivery within 5 working days of the dispatch date advised by the Company to the Customer. The Company shall endeavour to despatch Goods to the times quoted. The Company shall ensure the Goods are securely packaged and will not be liable for any loss arising from delays in despatch regardless of cause.",
        },
        {
          label: "c)",
          text: "Delivery may be temporarily suspended if the Customer is overdue in their account or has otherwise defaulted in any payment for any Goods supplied by the Company to the Customer.",
        },
        {
          label: "d)",
          text: "Dated product orders benefit from discounted rates and quicker lead times when placed before the end of Q1. Both the price and lead time advantage only apply when the required format of print ready artwork is received, approved and all agreed payments have been received in Q1. Any deviance from this may result in additional costs and lead time.",
        },
        {
          label: "e)",
          text: "Delivery dates should be considered approximate. The Company shall not be liable for any delays in delivery of the Goods as per Force Majeure or in the event of the Customer failing to provide the Company with adequate and accurate delivery or other related instructions within 4 weeks of the planned despatch date. This includes full information of multi despatch addresses, where applicable. The present shipping and custom clearance delays, caused by a combination of COVID, shortages of containers and freight carriers, are beyond our control. We will do everything we can to mitigate these when they occur and where possible, however, this is a worldwide problem. Should your order be delayed, we will keep you regularly informed on progress and the new delivery date once confirmed.",
        },
        {
          label: "f)",
          text: "The Company may, by giving notice, to the Customer up to ten business days before delivery, increase the price of the Goods to reflect any increase in cost that is due to:",
          subItems: [
            {
              label: "I.",
              text: "Any factor beyond the control of the Company.",
            },
            {
              label: "II.",
              text: "Any request by the Customer to amend delivery dates, addresses, quantities, or type of Goods to be supplied.",
            },
            {
              label: "III.",
              text: "Any delay caused by the Customer failing to supply accurate delivery instruction.",
            },
          ],
        },
        {
          label: "g)",
          text: "Container availability and increased shipping times are currently affecting some quoted lead times. Whilst the company will endeavour to deliver to estimated delivery dates, shipping and custom clearance times are not within our control.",
        },
      ],
    },
    {
      id: "force-majeure",
      title: "9. Force Majeure",
      paragraphs: [
        "The Company shall have no liability in respect of failure to deliver or to perform or delay in delivering or perform any obligations under the Contract with the Customer due to any cause of whatever nature outside the control of the Company. This includes but is not limited to such occurrences as acts of nature causing disruption, war, acts of terrorism, customs delays, border disputes and working practice restrictions as the result of COVID-19 or other such transmittable disease.",
      ],
    },
    {
      id: "liability",
      title: "10. Liability",
      clauses: [
        {
          label: "a)",
          text: "On arrival of the Goods, the Customer must examine them, and any visual defects must be notified to the Company in writing within three working days. Non-visual faults and defects must be notified within ten working days.",
        },
        {
          label: "b)",
          text: "In the event of the Customer, within the appropriate period described (above in ref. 10 a), notifying the Company of any fault or defect in the goods; and within the appropriate period described above (in 6.b), of damage in transit, mis-delivery, a quantity discrepancy or non-delivery; further upon the fault, defect or damage in transit, mis-delivery or quantity discrepancy being established to the Company\u2019s satisfaction, the Company will repair, or replace such goods, or make up any shortage, or credit at its discretion.",
        },
        {
          label: "c)",
          text: "The Company shall not replace Goods or make up shortages if faults are not notified in accordance with 8.a and 6.b, if the Customer or any third party has without prior written consent from the Company effected modifications or if the faults or defects were caused by fair wear and tear, accident, or any matter beyond the reasonable control of the Company.",
        },
      ],
    },
    {
      id: "retention-of-title",
      title: "11. Retention of Title",
      clauses: [
        {
          label: "a)",
          text: "Title to the Goods shall remain vested in the Company and such title shall not pass to the Customer until the purchase price of the Goods has been paid in full by the Customer and has been received in full by the Company.",
        },
        {
          label: "b)",
          text: "Until title has passed to the Customer, the Company shall have the authority to retake, sell, or otherwise deal or dispose of all or any part of the Goods.",
        },
        {
          label: "c)",
          text: "Until title has passed to the Customer, the Company or its agents shall be entitled, at any time, and without notice, to enter any property where the Company believes the Goods, or any part, are stored.",
        },
        {
          label: "d)",
          text: "Until title has passed to the Customer, the Customer shall store and mark the Goods in such a way that indicates title remains with the Company.",
        },
        {
          label: "e)",
          text: "Until title passes to the Customer, the Customer shall ensure that the Goods are insured to full replacement value and that the Company is noted as the loss payee.",
        },
        {
          label: "f)",
          text: "Irrespective if title to the goods remains vested with the Company, all risks for the goods will pass to the Customer upon delivery.",
        },
      ],
    },
    {
      id: "property-in-goods",
      title: "12. Property In Goods",
      clauses: [
        {
          label: "a)",
          text: "The Company may at any time revoke the Customer\u2019s power of sale by notice to the customer if the Customer is in default for longer than thirty days in the payment of any sum whatsoever due to the Company (whether in respect of the Goods or any other Goods supplied at any time by the Company to the Customer for any reason whatsoever) or if the Company has bona fide doubts as to the solvency of the Customer.",
        },
        {
          label: "b)",
          text: "The Customer\u2019s power of sale shall automatically cease if a receiver is appointed over any of the assets or the undertaking of the Customer or a winding up order is made against the Customer or if the Customer goes into voluntary liquidation (otherwise than for the purpose of reconstruction or amalgamation) or calls a meeting or makes any arrangement or composition with creditors or commits any act of bankruptcy.",
        },
        {
          label: "c)",
          text: "Upon determination of the Customer\u2019s power of sale under b and c above, the Customer shall place the Goods and the new products at the Company\u2019s disposal. The Company shall be entitled to enter the premises of the Customer for the purpose of removing the Goods and then to remove such Goods from the premises (including severance from the realty where necessary).",
        },
      ],
    },
    {
      id: "lien",
      title: "13. Lien",
      paragraphs: [
        "The Company shall have a general lien on all goods and property of the Customer in the possession of the Company in respect of sums outstanding and due from the Customer to the Company under this and any other Contract between the Customer and the Company. The Company may after giving fourteen working days\u2019 notice to the Customer of the intention to do so, dispose of the Goods and property and use the proceeds of sale against due sums.",
      ],
    },
    {
      id: "termination",
      title: "14. Termination",
      clauses: [
        {
          label: "a)",
          text: "The Customer is not entitled to terminate the Contract without the written consent of the Company.",
        },
        {
          label: "b)",
          text: "The Company is entitled to terminate the Contract if the Customer is in breach of Contract with the Company and fails to remedy that breach within fourteen working days of the Company\u2019s notice to do so, whether the breach is capable of remedy or otherwise.",
        },
        {
          label: "c)",
          text: "The Company is entitled to terminate the Contract if the Company has bona fide doubts as to the solvency of the Customer.",
        },
        {
          label: "d)",
          text: "The Company is entitled to terminate the Contract if a receiver is appointed over any of the assets or the undertaking of the Customer or a winding up order is made against the Customer, or the Customer goes into voluntary liquidation (otherwise than for the purpose of reconstruction or amalgamation) or calls a meeting of or makes any arrangement or composition with creditors or commits any act of bankruptcy.",
        },
        {
          label: "e)",
          text: "Where the Contract has been terminated in any of the sub clauses (a \u2013 d), the Customer shall be liable to pay the Company the Contract price for any work done by the Company prior to termination and/or to reimburse the Company for any expenses arising from such termination.",
        },
      ],
    },
    {
      id: "severance",
      title: "15. Severance",
      paragraphs: [
        "If at any time one or more of these conditions or any part thereof is held to be or becomes invalid, illegal, or unenforceable in any respect under any applicable law, the validity and enforceability of the remaining conditions shall not in any way be affected or impaired thereby.",
      ],
    },
    {
      id: "clerical-errors",
      title: "16. Clerical Errors",
      paragraphs: [
        "The Company reserves the right to correct any typographical or clerical errors made at any time by its Employees, Suppliers or Contractors.",
      ],
    },
    {
      id: "proper-law",
      title: "17. Proper Law",
      paragraphs: [
        "Any Contract between the Company and the Customer shall be subject to and governed by Indian Law. The Indian Courts will have exclusive jurisdiction, save for the enforcement against a Customer who has assets or who carries on business outside India, in which case the Court having jurisdiction in the place of these assets or the carrying out of business shall have jurisdiction for enforcement. It is not intended that any third party shall be entitled to any benefit afforded by these conditions or this Contract. All sums due are payable in Indian Rupee at the Company\u2019s trading address.",
      ],
    },
  ],
};
