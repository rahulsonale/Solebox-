import { Component } from 'react';

export default class ErrorBoundary extends Component {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    componentDidCatch(error) {
        console.error(error);
    }


    reset = () => {
        try {
            localStorage.removeItem('solebox:v1');
        } catch {
            /* ignore */
        }
        window.location.href = '/';
    };

    render() {
        if (!this.state.failed) return this.props.children;
        return (
            <div className="container">
                <h1>Box dropped.</h1>
                <p>Something broke on our side. Starting over will reset your bag.</p>
                <button type="button" className="btn btn--lime" onClick={this.reset}>
                    Start over
                </button>
            </div>
        );
    }
}