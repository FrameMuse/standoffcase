
import { classWithModifiers } from "../../resources/utils";
import { WeaponItemProps } from "../../resources/interfaces/weapon";
import { ReactComponent as SVGTriangle } from "../../assets/svg/triangle.svg";
import { getRarityIndex } from "../../app/components/Standoff/RaritySelector";

function FinalDrop({ weapon, hidden }: { weapon: WeaponItemProps, hidden?: boolean }) {
  const image = "/assets/images/weapon/" + weapon.id + ".png"
  return (
    <div className={classWithModifiers("case-final-drop__drop", [hidden ? "hidden" : null, weapon.class_name?.toLowerCase()])}>
      <div className="case-final-drop__triangles">
        {[...Array(getRarityIndex(weapon.class_name))].map((_, index) => (
          <SVGTriangle key={"TriangleSVG_" + index} />
        ))}
      </div>
      <div className="case-final-drop__name">{weapon.name} {weapon.subname}</div>
      <div className="case-final-drop__skin">
        <SVGTriangle />
        <img src={image} alt="skin image" className="case-final-drop__image" />
      </div>
    </div>
  )
}

export default FinalDrop
