function HiddenSpace({value, textBefore}) {
    return (
        <div style={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            gap: "10px",
            paddingBottom: "10px"
        }}>
            <div style={{
                fontSize: "17px",
                fontWeight: "400"
            }}>
                <p>{textBefore}</p>
            </div>
            <div style={{
                padding: "0px 10px",
                width: "160px",
                border: "1px solid #ddd",
                borderRadius: "5px",
                backgroundColor: "#fff",
                fontSize: "16px",
                textAlign: "center",
                borderBottom: "2px solid rgb(200, 206, 215)",
                borderRadius: "5px",
            }}>
                {value}
            </div>
        </div>
    );
}

export default HiddenSpace;