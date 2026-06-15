//component = html + css + js
//fragment
import './style.css';

const MyComponent = () =>{
    // const HoiDanIT = "Luong Duc";
    // const HoiDanIT = true;
    // const HoiDanIT = null;
    const HoiDanIT = {
        name: "LuongDuc",
        age : 21
    }
    return (
        <>
            <div> {JSON.stringify(HoiDanIT)} & hoidanIT update</div>
            <div>{console.log("adu")}</div>
            <div className="child" 
                style={{borderRadius: "10px"}}>child</div>
        </>
    );
}

export default MyComponent;
