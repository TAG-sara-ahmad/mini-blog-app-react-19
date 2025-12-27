import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useMemo, useState } from "react";
import { useSelector } from "react-redux";

import type { Blog, User } from "../../types";
import type { RootState } from "../redux/store";

type Period = "month" | "year";

type ChartItem = {
  name: string;
  users: number;
  blogs: number;
};

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const Analytics = () => {
  const { allUsers } = useSelector((state: RootState) => state.userReducer);
  const { blogs } = useSelector((state: RootState) => state.blogReducer);

  const [period, setPeriod] = useState<Period>("month");

  const chartData: ChartItem[] = useMemo(() => {
    const now = new Date();

    // LAST 30 DAYS (MONTH)

    if (period === "month") {
      const days: ChartItem[] = [];

      for (let i = 29; i >= 0; i--) {
        const day = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate() - i
        );

        const label = `${day.getDate()}/${day.getMonth() + 1}`;

        const usersCount = allUsers.filter((u: User) => {
          const d = new Date(u.createdAt);
          return (
            d.getDate() === day.getDate() &&
            d.getMonth() === day.getMonth() &&
            d.getFullYear() === day.getFullYear()
          );
        }).length;

        const blogsCount = blogs.filter((b) => {
          const d = new Date(b.createdAt);
          return (
            d.getDate() === day.getDate() &&
            d.getMonth() === day.getMonth() &&
            d.getFullYear() === day.getFullYear()
          );
        }).length;

        days.push({
          name: label,
          users: usersCount,
          blogs: blogsCount,
        });
      }

      return days;
    }

    //LAST 12 MONTHS (YEAR)
    const months: ChartItem[] = [];

    for (let i = 11; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);

      const label = `${MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}`;

      const usersCount = allUsers.filter((u) => {
        const d = new Date(u.createdAt);
        return (
          d.getMonth() === date.getMonth() &&
          d.getFullYear() === date.getFullYear()
        );
      }).length;

      const blogsCount = blogs.filter((b: Blog) => {
        const d = new Date(b.createdAt);
        return (
          d.getMonth() === date.getMonth() &&
          d.getFullYear() === date.getFullYear()
        );
      }).length;

      months.push({
        name: label,
        users: usersCount,
        blogs: blogsCount,
      });
    }

    return months;
  }, [allUsers, blogs, period]);

  return (
    <section className="w-full">
      {/* Header + Toggle */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-lg px-5">Analytics</h3>
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value as Period)}
          className="border rounded p-2 text-sm"
        >
          <option value="month">Last Month</option>
          <option value="year">Last Year</option>
        </select>
      </div>

      {/* Chart */}
      <ResponsiveContainer
        width={"80%"}
        height={400}
        style={{ margin: "0 auto 20px auto" }}
      >
        <LineChart width={600} height={300} data={chartData}>
          <CartesianGrid strokeDasharray={"6 6"} />
          <Line type="monotone" dataKey="users" stroke="red" />
          <Line type="monotone" dataKey="blogs" stroke="green" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend align={"right"} />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>
    </section>
  );
};

export default Analytics;
