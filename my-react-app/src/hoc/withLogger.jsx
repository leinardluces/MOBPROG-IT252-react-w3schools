import { useEffect } from 'react';

function withLogger(WrappedComponent, name) {
  const displayName =
    name || WrappedComponent.displayName || WrappedComponent.name || 'Component';

  function WithLogger(props) {
    useEffect(() => {
      console.log(`[withLogger] ${displayName} mounted`, props);
      return () => console.log(`[withLogger] ${displayName} unmounted`);
    }, []);

    return <WrappedComponent {...props} />;
  }

  WithLogger.displayName = `withLogger(${displayName})`;
  return WithLogger;
}

export default withLogger;
