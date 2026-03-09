import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faSpinner,
  faCheckCircle,
  faExclamationTriangle,
  faInfoCircle,
  faExclamationCircle,
  faTimes
} from '@fortawesome/free-solid-svg-icons';

const stateIcons = {
  loading: faSpinner,
  success: faCheckCircle,
  error: faExclamationTriangle,
  info: faInfoCircle,
  warning: faExclamationCircle
};

const Status = ({
  title = '',
  text = '',
  icon,
  state = '',
  onClose
}) => {
  const chosenIcon = icon || stateIcons[state] || null;
  const isLoading = state === 'loading';

  return (
    <div className={`status-box status-${state}`}>
      {chosenIcon && (
        <FontAwesomeIcon
          icon={chosenIcon}
          spin={state === 'loading'}
          className="status-icon"
        />
      )}
      <div className="status-content">
        {title && <div className="status-title">{title}</div>}
        {text && <div className="status-text">{text}</div>}
      </div>
      {!isLoading && onClose && (
        <button className="status-close" onClick={onClose}>
          <FontAwesomeIcon icon={faTimes} />
        </button>
      )}
    </div>
  );
};

export default Status;
