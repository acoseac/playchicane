import GuidePage, { guideMetadata } from "@/components/GuidePage";

export const metadata = guideMetadata("safety-car-strategy");

export default function Page() {
  return (
    <GuidePage
      slug="safety-car-strategy"
      answer="If you still need to stop and your tyres are not new, stop: behind the safety car everybody is slow, so the time you lose in the pits is much smaller. If you are leading on good tyres near the end, staying out can be the better call."
      shot="safetycar"
      alt="Lap 16 of a race in Chicane. The safety car has just come out, and the cars are closing up behind it."
      inTheGame="In Chicane you often get a warning: a car is stuck in the gravel, and the safety car may come. Stop now, before everybody else, or wait and see? You have a few seconds."
    >
      <h2>Why a stop gets cheaper</h2>
      <p>
        A safety car comes out when there is something dangerous on the track. Everybody slows down and lines up behind it.
        The pit lane still takes the same time, but the cars on the track now cover much less road while you are in there.
        So you lose fewer places. Teams call it a cheap stop.
      </p>
      <h2>Who should stop, and who should not</h2>
      <table>
        <thead>
          <tr>
            <th>You are</th>
            <th>Usually best</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>On old tyres, with a stop still to make</td>
            <td>Stop. This is the gift you were hoping for.</td>
          </tr>
          <tr>
            <td>Just out of the pits</td>
            <td>Stay out. Others will stop, and you gain their places.</td>
          </tr>
          <tr>
            <td>Leading, with a few laps left</td>
            <td>Hard. New tyres behind you are a danger, but so is giving up the lead.</td>
          </tr>
          <tr>
            <td>At the back</td>
            <td>Do the opposite of the cars in front. You have little to lose.</td>
          </tr>
        </tbody>
      </table>
      <h2>Two cars, one pit box</h2>
      <p>
        If both cars come in on the same lap, the second one waits while the first is served. That wait can cost more than
        you gain. A calm pit wall often stops one car and leaves the other out. One of them will be right.
      </p>
      <h2>And then it goes back in</h2>
      <p>
        The safety car wipes out every gap. Ten seconds of lead become half a second. When the race starts again, everybody
        attacks at once, and cold tyres have little grip. Think about who is behind you, and on which tyres, before you
        decide.
      </p>
    </GuidePage>
  );
}
