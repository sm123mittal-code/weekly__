import { useState } from 'react';

export default function WeeklyTracker() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const habits = [
    'Healthy Breakfast',
    '1 Fruit/Vegetable per Meal',
    'Water Only (No Soda)',
    'Limit Junk Food',
    '60 min Activity',
    'Strength Training (if workout day)',
    '8–9 Hours Sleep',
    'Screen Time < 2 hrs'
  ];

  const [checks, setChecks] = useState(
    Array(habits.length).fill(Array(days.length).fill(false))
  );

  const toggleCheck = (habitIndex, dayIndex) => {
    const newChecks = checks.map((row, rIndex) =>
      row.map((col, cIndex) =>
        rIndex === habitIndex && cIndex === dayIndex ? !col : col
      )
    );
    setChecks(newChecks);
  };

  return (
    <div className='p-6 max-w-4xl mx-auto'>
      <h1 className='text-2xl font-bold text-center mb-4'>
        Weekly Health Tracker
      </h1>
      <div className='overflow-x-auto'>
        <table className='w-full border border-gray-300'>
          <thead>
            <tr>
              <th className='border border-gray-300 p-2 bg-gray-100'>Habit</th>
              {days.map((day) => (
                <th key={day} className='border border-gray-300 p-2 bg-gray-100'>
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {habits.map((habit, hIndex) => (
              <tr key={habit}>
                <td className='border border-gray-300 p-2 font-medium'>
                  {habit}
                </td>
                {days.map((day, dIndex) => (
                  <td
                    key={day}
                    className='border border-gray-300 p-2 text-center'
                  >
                    <input
                      type='checkbox'
                      checked={checks[hIndex][dIndex]}
                      onChange={() => toggleCheck(hIndex, dIndex)}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className='mt-4 text-center text-gray-600'>
        ✔ Tick your habits each day. Repeat this sheet weekly!
      </p>
    </div>
  );
}
