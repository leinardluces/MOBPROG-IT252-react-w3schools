import React, { Component } from 'react';

// ES6 class component
class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = {
      campus: 'Asia Pacific College',
      course: 'BSIT-252',
      year: 'Your year level here',
    };
  }

  render() {
    const { label = 'Student Badge' } = this.props;
    const { course, year, campus } = this.state;

    return (
      <span className="legacy-badge" title="Official Student Status">
        {label} • {course} / {year} • {campus}
      </span>
    );
  }
}

// Higher-Order Component (HOC)
export const withFrame = (WrappedComponent) => {
  return class extends Component {
    render() {
      return (
        <div
          style={{
            border: '3px dashed #003366',
            borderRadius: '8px',
            padding: '8px',
            display: 'inline-block',
          }}
        >
          <WrappedComponent {...this.props} />
        </div>
      );
    }
  };
};

export default LegacyBadge;