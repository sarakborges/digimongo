import './IntroductionDialogEnvironment.style.css'

export function IntroductionDialogEnvironment() {
  return (
    <div className="introduction-dialog-environment" aria-hidden="true">
      <span
        className="introduction-dialog-signal"
        data-signal="first"
      />
      <span
        className="introduction-dialog-signal"
        data-signal="second"
      />
      <span
        className="introduction-dialog-signal"
        data-signal="third"
      />
    </div>
  )
}
