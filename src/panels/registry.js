import Placeholder from "./Placeholder"
import TextAreaPanel from "./TextAreaPanel"

// Never reuse, reorder, or delete a number. Retired panels keep their slot.
export const PANELS = {
    1 : { title: "Placeholder", component: Placeholder },
    2 : { title: "Placeholder2", component: Placeholder },
    3 : { title: "Placeholder3", component: Placeholder },
    4 : { title: "Placeholder4", component: Placeholder },
    5 : { title: "Text Area", component: TextAreaPanel},
}