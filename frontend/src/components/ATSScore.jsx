export default function ATSScore({ data }) {
  let score = 0;

  if (data.name) score += 10;
  if (data.education) score += 15;
  if (data.skills.length >= 5) score += 25;
  if (data.experience) score += 20;
  if (data.projects) score += 20;

  return (
    <div className="mt-4 p-4 bg-green-50 border-l-4 border-green-500">
      <h3 className="font-semibold">ATS Compatibility Score</h3>
      <p className="text-xl font-bold">{score} / 100</p>

      <p className="text-sm text-gray-600">
        Tip: Add more skills & experience to improve score
      </p>
    </div>
  );
}
