import React from 'react';
import useAuth from '../../hooks/useAuth';
import { Chart } from 'react-chartjs-2';
import { fetchAttendanceData, fetchFinanceData } from '../../services/apiService';

const SuperAdminDashboard: React.FC = () => {
    const { user } = useAuth();
    const [attendanceData, setAttendanceData] = React.useState<{ date: string; count: number }[]>([]);
    const [financeData, setFinanceData] = React.useState<{ month: string; income: number; expenses: number }[]>([]);

    React.useEffect(() => {
        const loadData = async () => {
            const attendance = await fetchAttendanceData();
            const finance = await fetchFinanceData();
            setAttendanceData(attendance);
            setFinanceData(finance);
        };
        loadData();
    }, []);

    const attendanceChartData = {
        labels: attendanceData.map(data => data.date),
        datasets: [
            {
                label: 'Attendance',
                data: attendanceData.map(data => data.count),
                backgroundColor: 'rgba(75, 192, 192, 0.6)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
            },
        ],
    };

    const financeChartData = {
        labels: financeData.map(data => data.month),
        datasets: [
            {
                label: 'Income',
                data: financeData.map(data => data.income),
                backgroundColor: 'rgba(153, 102, 255, 0.6)',
                borderColor: 'rgba(153, 102, 255, 1)',
                borderWidth: 1,
            },
            {
                label: 'Expenses',
                data: financeData.map(data => data.expenses),
                backgroundColor: 'rgba(255, 99, 132, 0.6)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 1,
            },
        ],
    };

    return (
        <div className="super-admin-dashboard">
            <h1>Welcome, {user?.name}</h1>
            <div className="charts">
                <div className="attendance-chart">
                    <h2>Attendance Overview</h2>
                    <Chart type="bar" data={attendanceChartData} />
                </div>
                <div className="finance-chart">
                    <h2>Finance Overview</h2>
                    <Chart type="line" data={financeChartData} />
                </div>
            </div>
        </div>
    );
};

export default SuperAdminDashboard;