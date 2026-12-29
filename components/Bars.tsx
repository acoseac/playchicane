/** Speed and money, out of five: the same bars as on the game's cards. */
export default function Bars({ speed, money }: { speed: number; money: number }) {
  return (
    <dl className="bars">
      {[
        ["Speed", speed] as const,
        ["Money", money] as const,
      ].map(([name, value]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd aria-label={`${value} out of 5`}>
            {[1, 2, 3, 4, 5].map((step) => (
              <i key={step} className={step <= value ? "on" : undefined} />
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
