import Placeholder from "./Placeholder"
import TextAreaPanel from "./TextAreaPanel"
import HeaderPanel from "./HeaderPanel"
import DisplayPanel from "./DisplayPanel"
import EmptySpacePanel from "./EmptySpacePanel"
import ImageDisplay from "./ImageDisplay"
import ShapePanel from "./ShapePanel"

// Never reuse, reorder, or delete a number. Retired panels keep their slot.
export const PANELS = {
    //1 : { title: "Image Display", component: ImageDisplay },
    2 : { title: "Header", component: HeaderPanel },
    3 : { title: "On Sale", component: Placeholder },
    4 : { title: "Display", component: DisplayPanel },
    5 : { title: "Text Area", component: TextAreaPanel },
    6 : { title: "Empty Space Panel", component: EmptySpacePanel },
    7 : { title: "Shape Panel", component: ShapePanel},
}