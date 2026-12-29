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
          <dd>
            <span className="unseen">{value} out of 5</span>
            {[1, 2, 3, 4, 5].map((step) => (
              <i key={step} aria-hidden className={step <= value ? "on" : undefined} />
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
