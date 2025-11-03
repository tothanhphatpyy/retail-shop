const React = require('react');

function Homepage() {
  return (
    <div className="page-width">
      <div className="text-center">
        <h1>Custom Homepage</h1>
        <p>Đây là trang chủ đã được custom</p>
      </div>
    </div>
  );
}

Homepage.propTypes = {};

Homepage.defaultProps = {};

export { Homepage };
export default Homepage;