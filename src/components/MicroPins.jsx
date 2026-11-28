import React from 'react';
import './MicroPins.css';
import { Check, Plus } from 'lucide-react';

export default function MicroPins({ pins, onTogglePin }) {
  return (
    <div className="pins-card">
      <div className="pins-header">
        <div>
          <h3 className="pins-title">Interchangeable Micro-Pins</h3>
          <p className="pins-subtitle">Cartridge biosensors for quick blood tests</p>
        </div>
        <span className="pins-badge">MODULAR SYSTEM</span>
      </div>

      <div className="pins-grid">
        {pins.map(pin => (
          <div
            key={pin.id}
            className={`pin-item ${pin.attached ? 'attached' : ''}`}
            onClick={() => onTogglePin && onTogglePin(pin.id)}
          >
            <div className="pin-icon">{pin.icon}</div>
            <div className="pin-name">{pin.name}</div>
            <div className="pin-status">
              {pin.attached ? (
                <span className="pin-tag attached">
                  <Check size={11} strokeWidth={3} /> Attached
                </span>
              ) : (
                <span className="pin-tag ready">
                  <Plus size={11} strokeWidth={2} /> Ready
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
