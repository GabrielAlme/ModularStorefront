import Placeholder from "./Placeholder"
import TextAreaPanel from "./TextAreaPanel"
import HeaderPanel from "./HeaderPanel"

// Never reuse, reorder, or delete a number. Retired panels keep their slot.
export const PANELS = {
    1 : { title: "Rotating Display", component: Placeholder },
    2 : { title: "Header", component: HeaderPanel },
    3 : { title: "On Sale", component: Placeholder },
    4 : { title: "Display", component: Placeholder },
    5 : { title: "Text Area", component: TextAreaPanel},
}