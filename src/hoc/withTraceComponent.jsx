// HOC: records renders through the same withTrace HOF used by services.
import { withTrace } from '../utils/hof.js';

export function withTraceComponent(Component, name) {
  const traced = withTrace(`render:${name}`, (props) => <Component {...props} />);
  function Traced(props) {
    return traced(props);
  }
  Traced.displayName = `withTrace(${name})`;
  return Traced;
}
