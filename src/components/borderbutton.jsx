const Borderbutton = ({img,iconRight,className = ""}) => {
    return (
        <div className="Borderbutton" >
            <button className={className}>{img && <img src={img} alt="icon" className="btn-img" />}{iconRight && <span >{iconRight}</span>}</button>
        </div>
    )
}
export default Borderbutton