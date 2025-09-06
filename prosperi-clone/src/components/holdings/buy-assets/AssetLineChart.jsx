import { CartesianGrid, Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";

function AssetLineChart(props) {

    const data = props.data.reverse();

    function prepareData(data) {
        const DATA = [];
        for(let i = data.length-1; i >= 0; i--) {
            DATA.push(data[i]);
        }
        return DATA;
    }

    return (
        <ResponsiveContainer width="100%" height={200}>
          <LineChart width={700} height={250} data={prepareData(data)}
              margin={{ top: 10, right: 50, left: 0, bottom: 0 }}>
                <CartesianGrid vertical={false}  />
                <XAxis dataKey="date" tick={{stroke: 'black', strokeWidth: 0, fontSize: "10px"}} />
                <YAxis tick={{stroke: 'black', strokeWidth: 0, fontSize: "12px"}} />
                <Tooltip />
                <Line
                    type="monotone"
                    dataKey="price" 
                    stroke="#2F4858"
                    dot={false}
                    legendType="line"
                    strokeWidth={1}
                />
          </LineChart>
        </ResponsiveContainer>
    );
}

export default AssetLineChart;