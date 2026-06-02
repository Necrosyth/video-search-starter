class MockVertexAI {
  constructor() {
    this.intervalId = null;
  }

  StreamVideoStubs(callback) {
    // Emit a mock video frame every 300ms
    this.intervalId = setInterval(() => {
      const frame = {
        timestamp: Date.now(),
        frameId: Math.random().toString(36).slice(2),
        raw_data: "buffer_string",
      };
      callback(frame);
    }, 300);
  }

  AnalyzeFrame(frame, query) {
    // Simulate a slow API call that takes 800ms
    return new Promise((resolve) => {
      setTimeout(() => {
        // Return true 20% of the time, otherwise false
        const match = Math.random() < 0.2;
        resolve(match);
      }, 800);
    });
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}

export default MockVertexAI;
