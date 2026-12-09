/**
 * GROQ projections for client sections, merged into every page's `sections`
 * projection. Only needed to dereference fields (links, references); plain
 * fields are already included. Each entry is a conditional projection ending
 * in a comma, e.g.
 * `_type == "pricingSection" => {plans[]{..., link{${linkFields}}}},`
 */
export const clientSectionFields = "";
