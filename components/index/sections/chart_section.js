import useTranslation from "next-translate/useTranslation";
import { useSelector } from "react-redux";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

import LoadingPageS1 from '../../tools/loading/loadingPageS1'


const CustomizedAxisTick = (props) => {
    const { x, y, stroke, payload } = props;

    return (
        <>
            <g transform={`translate(${x - 12},${y + 5})`}>
                <text x={0} y={0} dy={16} textAnchor="end" fill="#B9C1D9" style={{ fontSize: '12px' }}  >
                    {payload.value}
                </text>
            </g>
        </>
    );
}

export default function Chart_section() {

    const { t } = useTranslation('common')
    // const { graphs, loading } = useSelector(({ index }) => index)

    return (
        <div className='ChartHome'>
            <div className='sectionS1'>
                <div className='head_ flexBetween'>
                    <h2>{t('Sales Report')}</h2>
                </div>

                {/* <LoadingPageS1 /> */}

                <ResponsiveContainer width="100%" height={400}>
                    <AreaChart height={250}
                        margin={{ top: 0, right: 30, left: 0, bottom: 40 }}>
                        <defs>
                            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="25%" stopColor="#17C3B2" stopOpacity={.8} />
                                <stop offset="75%" stopColor="#17C3B2" stopOpacity={.2} />

                            </linearGradient>

                        </defs>
                        <XAxis tick={<CustomizedAxisTick />} dataKey="name" tickLine={false} style={{ fontWeight: 100 }} />
                        <YAxis type="number" tickMargin={25} tick={{ fill: '#B9C1D9' }} tickLine={{ stroke: '#fff' }} domain={[0, 'dataMax + 50']} allowDataOverflow={true} />
                        <CartesianGrid horizontal={true} vertical={false} strokeDasharray="1 1" stroke='#B9C1D9' />
                        <Tooltip />

                        <Area type="monotone" dataKey="المبيـــعات" stroke="#17C3B2" strokeWidth={'3px'} fillOpacity={1} fill="url(#colorUv)" />

                    </AreaChart>
                </ResponsiveContainer>

            </div>
        </div>
    );
}