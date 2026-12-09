"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  TooltipProps,
  XAxis,
  YAxis,
} from "recharts";
import {
  NameType,
  ValueType,
} from "recharts/types/component/DefaultTooltipContent";

import { motion } from "framer-motion";
import type { ContributionActivity } from "../libs/types";
import { getFormattedDate } from "@/shared/libs/date";
import { useDarkMode } from "@/shared/context/darkModeContext";

function ChartSectionHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6 space-y-2">
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex items-center gap-3"
      >
        <div className="h-px w-5 bg-gray-400 dark:bg-gray-600 flex-shrink-0" />
        <span className="font-mono text-[10px] tracking-[0.45em] uppercase text-gray-600 dark:text-gray-400">
          Activity
        </span>
      </motion.div>
      <motion.h3
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.06 }}
        className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white"
      >
        {title}
      </motion.h3>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.12 }}
        className="text-sm text-gray-600 dark:text-gray-400"
      >
        {description}
      </motion.p>
    </div>
  );
}

export default function GitHubActivityGraph({
  activity,
}: {
  activity: ContributionActivity;
}) {
  const { isDarkMode } = useDarkMode();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="max-w-full">
        <ChartSectionHeading
          title="Activity Graph"
          description="GitHub contributions over the last 31 days."
        />
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart
            width={730}
            height={250}
            data={activity.contributions}
            title="GitHub contributions per day"
            accessibilityLayer
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor={isDarkMode ? "#26a64160" : "#26a641"}
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor={isDarkMode ? "#26a64160" : "#26a641"}
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <XAxis dataKey="shortDate" />
            <YAxis />
            <CartesianGrid
              strokeDasharray="2 3"
              stroke={isDarkMode ? "#ffffff20" : "#00000020"}
            />
            <Tooltip content={<ContributionsToolTip />} />
            <Area
              dot
              activeDot
              strokeWidth={3}
              type="monotone"
              dataKey="contributionCount"
              stroke={isDarkMode ? "#26a641" : "#216e39"}
              fillOpacity={1}
              fill="url(#colorUv)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="max-w-full">
        <ChartSectionHeading
          title="Productivity by Day"
          description="Contributions by day of the week."
        />
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            width={730}
            height={250}
            data={activity.contributionCountByDayOfWeek}
            title="GitHub contributions per weekday"
            accessibilityLayer
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="2 3"
              stroke={isDarkMode ? "#ffffff20" : "#00000020"}
            />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip content={<ContributionCountByDayOfWeekToolTip />} />
            <Bar dataKey="count" fill="#26a641" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

const ContributionsToolTip = ({
  active,
  payload,
}: TooltipProps<ValueType, NameType>) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-5 rounded-md bg-white dark:bg-darkSecondary text-black dark:text-gray-200 text-sm max-w-[250px] w-fit shadow-lg">
        <p className="label">
          <span className="font-medium">Date :</span>{" "}
          {getFormattedDate(new Date(payload[0].payload.date))}
        </p>
        <p className="desc">
          <span className="font-medium">Commit Count :</span> {payload[0].value}
        </p>
      </div>
    );
  }

  return null;
};

const ContributionCountByDayOfWeekToolTip = ({
  active,
  payload,
}: TooltipProps<ValueType, NameType>) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-5 rounded-md bg-white dark:bg-darkSecondary text-black dark:text-gray-200 text-sm max-w-[250px] w-fit shadow-lg">
        <p className="label">
          <span className="font-medium">Day :</span> {payload[0].payload.day}
        </p>
        <p className="desc">
          <span className="font-medium">Commit Count :</span> {payload[0].value}
        </p>
      </div>
    );
  }

  return null;
};
