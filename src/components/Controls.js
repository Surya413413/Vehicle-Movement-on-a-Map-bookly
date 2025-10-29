import React from 'react';
import './Controls.css';

function Controls({ currentPosition, isPlaying, togglePlay, resetSimulation, speed }) {
  return (
    <div className="controls">
      <h3>Vehicle Status</h3>
      <p><strong>Coordinates:</strong> {currentPosition?.lat?.toFixed(6)}, {currentPosition?.lng?.toFixed(6)}</p>
      <p><strong>Time:</strong> {currentPosition?.timestamp ? new Date(currentPosition.timestamp).toLocaleTimeString() : 'N/A'}</p>
      <p><strong>Speed:</strong> {speed} km/h</p>

      <div className="buttons">
        <button onClick={togglePlay} className={isPlaying ? 'pause' : 'play'}>
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button onClick={resetSimulation} className="reset">Reset</button>
      </div>
    </div>
  );
}

export default Controls;
