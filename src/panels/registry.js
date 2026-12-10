import Placeholder from "./Placeholder"
import TextAreaPanel from "./TextAreaPanel"
import HeaderPanel from "./HeaderPanel"
import DisplayPanel from "./DisplayPanel"
import EmptySpacePanel from "./EmptySpacePanel"
import ImageDisplay from "./ImageDisplay"
import ShapePanel from "./ShapePanel"
import CarouselDisplayPanel from "./CarouselDisplayPanel"
import SaleDisplayPanel from "./SaleDisplayPanel"
import PageDisplayPanel from "./PageDisplayPanel"

// Never reuse, reorder, or delete a number. Retired panels keep their slot.
export const PANELS = {
    //1 : { title: "Image Display", component: ImageDisplay },
    2 : { title: "Header", component: HeaderPanel },
    3 : { title: "On Sale Display", component: SaleDisplayPanel },
    4 : { title: "Display", component: DisplayPanel },
    5 : { title: "Text Area", component: TextAreaPanel },
    6 : { title: "Empty Space Panel", component: EmptySpacePanel },
    7 : { title: "Custom Shape Panel", component: ShapePanel},
    8 : { title: "Carousel Display", component: CarouselDisplayPanel},
    9 : { title: "Page Display", component: PageDisplayPanel},
}