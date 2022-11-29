import { Outlet, Link } from 'react-router-dom';
import Card from 'react-bootstrap/Card';
import Accordion from 'react-bootstrap/Accordion';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import AccordionItem from 'react-bootstrap/esm/AccordionItem';
import AccordionHeader from 'react-bootstrap/esm/AccordionHeader';
import AccordionBody from 'react-bootstrap/esm/AccordionBody';
import ListGroup from 'react-bootstrap/ListGroup';
import ListGroupItem from 'react-bootstrap/esm/ListGroupItem';
import searchDemo from '../demo_pics/set_search_demo.png';
import intersectionDemo from '../demo_pics/intersection_search_demo.png';
import importDemo from '../demo_pics/import_demo.png';
import parserDemo from '../demo_pics/parser_demo.png';
import parserEditDemo from '../demo_pics/parser_edit_demo.png';
import marketReportSearch from '../demo_pics/market_report_search.png';
import marketReportGraph from '../demo_pics/market_report_graph.png';
import marketReportSetlist from '../demo_pics/market_report_setlist.png';
import marketReportPrint from '../demo_pics/market_report_print.png';

const Layout = () => {
  return (
    <div className="w-100 mx-auto mt-5">
      <h3 className="text-center">Welcome to Price Guide Software 2.0.</h3>
      <Card className="w-50 mx-auto mt-5">
        <Card.Header>Getting Started & Instructions</Card.Header>
        <Card.Body>
          <Accordion>
            <AccordionItem eventKey="0">
              <AccordionHeader>Import a Set</AccordionHeader>
              <AccordionBody>
                <ListGroup as="div">
                  <ListGroupItem as="li" className="p-4">
                    <Col>
                      <p>1. To import a checklist, drag and drop OR click to select file for import upload.</p>
                      <p>
                        <i>(Please note only *.csv files will be accepted.)</i>
                      </p>
                      <img src={importDemo} alt="pgs-import-demo" style={{ width: 400 }} />
                    </Col>
                  </ListGroupItem>
                  <ListGroupItem as="li" className="p-4">
                    <Col>
                      <p>2. Upon upload, you will receive one of two messages:</p>
                      <ListGroup as="ul">
                        <ListGroupItem as="li" variant="success">
                          CSV is validated successfully
                        </ListGroupItem>
                        <p style={{ marginTop: '1em' }}>
                          <i>OR</i>
                        </p>
                        <ListGroupItem as="li" variant="danger">
                          CSV is in wrong format!
                        </ListGroupItem>
                      </ListGroup>
                    </Col>
                  </ListGroupItem>
                  <ListGroupItem as="li" className="p-4">
                    <Col>
                      <p>
                        3. If the CSV is validated successfully, you will be able to import the file into the database.
                      </p>
                      <p>If the CSV is in the wrong format, you will be returned to Step 1.</p>
                    </Col>
                  </ListGroupItem>
                </ListGroup>
              </AccordionBody>
            </AccordionItem>
            <AccordionItem eventKey="1">
              <AccordionHeader>Search & View</AccordionHeader>
              <AccordionBody>
                <p>
                  Within Search & View, you can perform both <strong>Set Search</strong> and{' '}
                  <strong>Intersection Search</strong> actions.
                </p>
                <p>
                  If you wish to complete a <strong>Set Search:</strong>
                </p>
                <ListGroup as="ol" numbered>
                  <ListGroupItem as="li">
                    Select "Set Search" from the dropdown menu in the top left-hand corner.
                  </ListGroupItem>
                  <ListGroupItem as="li">
                    Enter the Set Name and Set Year keywords into the text input boxes.
                    <br />
                    <br />
                    Additionally, select a category from the dropdown menu or use the filter option to search for a
                    category.
                    <br />
                    <img src={searchDemo} alt="pgs-search-demo" style={{ width: 200 }} />
                  </ListGroupItem>
                  <ListGroupItem as="li">
                    You will be presented with a list of results based on your search parameters.
                    <br />
                    <br />
                    Select a result to populate the page with information about the set and a table of cards within the
                    set.
                  </ListGroupItem>
                </ListGroup>
                <br />
                <p>
                  If you wish to complete an <strong>Intersection Search:</strong>
                </p>
                <ListGroup as="ol" numbered>
                  <ListGroupItem as="li">
                    Select the desired attribute category from the query dropdown menu.
                  </ListGroupItem>
                  <ListGroupItem as="li">
                    Type the search term you wish to associate with the attribute into the search bar above the dropdown
                    menu.
                    <img src={intersectionDemo} alt="pgs-intersection-demo" style={{ width: 400 }} />
                  </ListGroupItem>
                  <ListGroupItem as="li">
                    Use the toggle button to include or exclude the query parameter from your intersection search. Click
                    "Add to Query" to add to the query.
                    <br />
                    <br />
                    To remove a query, simply click the query box to delete it from your search.
                  </ListGroupItem>
                  <ListGroupItem as="li">
                    Click "Search for Intersection" to submit your query parameters.
                    <br />
                    <br />
                    The results of your intersection search will appear below.
                  </ListGroupItem>
                </ListGroup>
              </AccordionBody>
            </AccordionItem>
            <AccordionItem eventKey="2">
              <AccordionHeader>Price Cards</AccordionHeader>
              <AccordionBody>Sample Text (TBD)</AccordionBody>
            </AccordionItem>
            <AccordionItem eventKey="3">
              <AccordionHeader>Validate Marketplace Data</AccordionHeader>
              <AccordionBody>
                <ListGroup as="ol" numbered>
                  <ListGroupItem as="li">
                    To use the eBay Parser Validation Feature, first choose the sport/non-sport category from the
                    dropdown menu.
                  </ListGroupItem>
                  <ListGroupItem as="li">
                    To the right of the dropdown menu, enter your desired start and end date ranges to filter results.
                    <br />
                    <img src={parserDemo} alt="pgs-parser-demo" style={{ width: 400 }} />
                  </ListGroupItem>
                  <ListGroupItem as="li">
                    A list of matches will display below and you will have the option to <strong>Approve</strong>,{' '}
                    <strong>Reject</strong>, or <strong>Edit</strong> cards.
                    <br />
                    <br />
                    Click Approve or Reject to approve or reject a match.
                    <br />
                    <br />
                    To edit, click on the Edit button. In the following popup, select a new match and click the "Save
                    Changes" button to save your changes.
                    <br />
                    <img src={parserEditDemo} alt="pgs-parser-demo" style={{ width: 400 }} />
                  </ListGroupItem>
                </ListGroup>
              </AccordionBody>
            </AccordionItem>
            <AccordionItem eventKey="4">
              <AccordionHeader>Generate Market Reports</AccordionHeader>
              <AccordionBody>
                <ListGroup as="ol" numbered>
                  <ListGroupItem as="li">
                    Select the desired attribute category from the query dropdown menu.
                  </ListGroupItem>
                  <ListGroupItem as="li">
                    Type the search term you wish to associate with the attribute into the search bar above the dropdown
                    menu.
                  </ListGroupItem>
                  <ListGroupItem as="li">
                    Use the toggle button to include or exclude the query parameter from your market report. Click "Add
                    to Query" to add to the query.
                    <img src={marketReportSearch} alt="pgs-market-search-demo" style={{ width: 400 }} />
                    <br />
                    <br />
                    To remove a query, simply click the query box to delete it from your report query.
                  </ListGroupItem>
                  <ListGroupItem as="li">
                    Click "Search for Intersection" to submit your market report query parameters.
                  </ListGroupItem>
                  <ListGroupItem as="li">
                    You will be redirected to a new page which generates your report.
                    <br />
                    <br />
                    The column on the left-hand side displays three market report options:{' '}
                    <strong>Market Statistics</strong>, <strong>Detailed Set List</strong> and <strong>Print</strong>.
                    <br />
                    <br />
                    <strong>Market Statistics</strong> produces detailed graphs based on your query.
                    <img src={marketReportGraph} alt="pgs-market-graph-demo" style={{ width: 400 }} />
                    <br />
                    <br />
                    <strong>Detailed Set List</strong> provides a thorough report of sets based on your query.
                    <br />
                    <img src={marketReportSetlist} alt="pgs-market-setlist-demo" style={{ width: 400 }} />
                    <br />
                    <br />
                    <strong>Print</strong> allows you to print your market report.
                    <img src={marketReportPrint} alt="pgs-market-print-demo" style={{ width: 400 }} />
                  </ListGroupItem>
                </ListGroup>
              </AccordionBody>
            </AccordionItem>
          </Accordion>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Layout;
