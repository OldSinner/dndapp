import BackgroundMusic from './BackgroundMusic'
import mainMusic from '../mainbg.mp3'

export default function HomeMusic() {
  return <BackgroundMusic src={mainMusic} activationSelector=".hero-panel" />
}
