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
    1 : { title: "Header", component: HeaderPanel },
    2 : { title: "Text Area", component: TextAreaPanel },
    3 : { title: "Display", component: DisplayPanel },
    4 : { title: "Empty Space Panel", component: EmptySpacePanel },
    5 : { title: "Carousel Display", component: CarouselDisplayPanel},
    6 : { title: "Page Display", component: PageDisplayPanel},
    7 : { title: "On Sale Display", component: SaleDisplayPanel },
    8 : { title: "Custom Shape Panel", component: ShapePanel},
    //9 : { title: "Image Display", component: ImageDisplay },

}