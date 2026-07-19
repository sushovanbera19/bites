import "../../../public/styles/heading.css"

const Heading=({text,Regheading,className = ""})=>{
    return(
        <div className="common-heading">
        <h4 className={className}>{text}{Regheading}</h4>
        </div>
    )
}
export default Heading