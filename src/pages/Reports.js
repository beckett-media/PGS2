import { useContext, useState } from 'react';
import { Col, Nav } from 'react-bootstrap';
import { TokenContext } from '../AppRouter';
import MarketTracking from '../components/MarketTracking';
import PlayerPercentageReport from '../components/PlayerPercentageReport';

const Reports = () => {
  const [activeKey, setActiveKey] = useState('market-tracking');

  return (
    <Col className="d-flex flex-grow-1 style={{ flexDirection: 'column' }} pt-4">
      <Col sm={2} className="h-100 px-3">
        <Nav
          className="flex-column"
          variant="pills"
          activeKey={activeKey}
          onSelect={(selectedKey) => setActiveKey(selectedKey)}
        >
          <Nav.Item>
            <Nav.Link eventKey="market-tracking">Market Tracking Report</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link eventKey="ppr">Player Percentage Report</Nav.Link>
          </Nav.Item>
        </Nav>
      </Col>
      <Col sm={10} className="pl-5 pr-0">
        {activeKey === 'market-tracking' ? <MarketTracking /> : null}
        {activeKey === 'ppr' ? <PlayerPercentageReport /> : null}
      </Col>
    </Col>
  );
};

export default Reports;
