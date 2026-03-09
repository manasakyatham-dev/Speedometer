import { Component} from "react";
import './index.css'

class Speedometer extends Component {
    state = {count : 0}
 
    accelerateOn = () => {
        this.setState(prevState => ({
            count: prevState.count < 200 ? prevState.count+ 10 : prevState.count
        }))
    }

    applyBrake = () => {
        this.setState(prevState => ({
            count: prevState.count > 0 ? prevState.count - 10 : prevState.count
        }))
    }

    render() {
    const {count} = this.state
        return (
            <div className="background-container">
                <h1 className="speedometer-title">SPEEDOMETER</h1>
                <img src="https://assets.ccbp.in/frontend/react-js/speedometer-img.png" 
                className="speedometer-image" />
                <p className="speed-count">Speed is {count}mph</p>
                <p className="speed-min-max-limit">Min Limit is 0mph, Max Limit is 200mph</p>
                <div>
                    <button className="accelerate-button" onClick={this.accelerateOn}>Accelerate</button>
                    <button className="brake-button" onClick={this.applyBrake}>Apply Brake</button>
                </div>
            </div>
        )
    }
}

export default Speedometer