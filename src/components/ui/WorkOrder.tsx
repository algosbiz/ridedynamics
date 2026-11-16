// A workshop work order: each job on its own ruled line with a tick box.
// The boxes are ticked off one by one as the list scrolls into view
// (src/lib/motion.ts). Without the script they are shown ticked.

type Job = { title: string; text: string };

export default function WorkOrder({
  jobs,
  start = 1,
  className = "",
}: {
  jobs: Job[];
  start?: number; // number of the first job, when a list is split up
  className?: string;
}) {
  return (
    <ol className={`work-order ${className}`} start={start} data-work-order>
      {jobs.map((job, index) => (
        <li className="work-order__job" key={job.title}>
          <span className="work-order__box" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M4 12.5l5 5L20 6" />
            </svg>
          </span>
          <span className="work-order__no mono" aria-hidden="true">
            {String(start + index).padStart(2, "0")}
          </span>
          <h3 className="work-order__title">{job.title}</h3>
          <p className="work-order__text">{job.text}</p>
        </li>
      ))}
    </ol>
  );
}
