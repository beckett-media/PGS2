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
import Image from 'react-bootstrap/Image';
import styles from './PGSHome.scss';
import { AiOutlineInfoCircle } from 'react-icons/ai';

const Layout = () => {
  return (
    <div className="w-100 mx-auto mt-5">
      <h3 className="text-center">Welcome to Price Guide Software 2.0.</h3>
      <Card className="w-50 mx-auto mt-5">
        <Card.Header>
          <AiOutlineInfoCircle size={20} className="info-icon" />
          Getting Started & Instructions
        </Card.Header>
        <Card.Body>
          <Accordion>
            <AccordionItem eventKey="0">
              <AccordionHeader>Import a Set</AccordionHeader>
              <AccordionBody>
                <ListGroup as="ul">
                  <ListGroupItem as="li" className="instructions-padding">
                    <Col>
                      <p>1. To import a checklist, drag and drop OR click to select file for import upload.</p>
                      <p>
                        <i>(Please note only *.csv files will be accepted.)</i>
                      </p>
                      <Image src="/images/import_demo.png" rounded fluid />
                    </Col>
                  </ListGroupItem>
                  <ListGroupItem as="li" className="instructions-padding">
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
                  <ListGroupItem as="li" className="instructions-padding">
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
                <ListGroup as="ul">
                  <ListGroupItem as="li" className="instructions-padding">
                    <p>1. Select "Set Search" from the dropdown menu in the top left-hand corner.</p>
                  </ListGroupItem>
                  <ListGroupItem as="li" className="instructions-padding">
                    <p>2. Enter the Set Name and Set Year keywords into the text input boxes.</p>
                    <p>
                      Additionally, select a category from the dropdown menu to return only results from that item
                      category. You can use the filter option to search for a category within the dropdown.
                    </p>
                    <Image src="/images/set_search_demo.png" rounded fluid />
                  </ListGroupItem>
                  <ListGroupItem as="li" className="instructions-padding">
                    <p>3. You will be presented with a list of results based on your search parameters.</p>
                    Select a result to populate the page with information about the set and a table of cards within the
                    set.
                  </ListGroupItem>
                  <ListGroupItem as="li" className="instructions-padding">
                    <p>4. Switch to the pricing grid by selecting the Pricing Grid toggle to begin pricing.</p>
                    <Image src="/images/select_pricing_grid.png" rounded fluid />
                  </ListGroupItem>
                </ListGroup>
                <p className="instructions-margins">
                  If you wish to complete an <strong>Intersection Search:</strong>
                </p>
                <ListGroup as="ul">
                  <ListGroupItem as="li">
                    <p>1. Select the desired attribute category from the query dropdown menu.</p>
                  </ListGroupItem>
                  <ListGroupItem as="li">
                    <p>
                      2. Type the search term you wish to associate with the attribute into the search bar above the
                      dropdown menu.
                    </p>
                    <Image src="/images/intersection_search_demo.png" rounded fluid />
                  </ListGroupItem>
                  <ListGroupItem as="li">
                    <p>
                      3. Use the toggle button to include or exclude the query parameter from your intersection search.
                      If it is green, in "Include" mode, clicking switches it to red, "Exclude" mode. Click "Add to
                      Query" to add to the query.
                    </p>
                    <p>To remove a query, simply click the x on the query term to delete it from your search.</p>
                  </ListGroupItem>
                  <ListGroupItem as="li">
                    <p>4. Click "Search for Intersection" to submit your query parameters.</p>
                    <p>The results of your intersection search will appear below.</p>
                  </ListGroupItem>
                </ListGroup>
              </AccordionBody>
            </AccordionItem>
            <AccordionItem eventKey="2">
              <AccordionHeader>Price Cards</AccordionHeader>
              <AccordionBody>
                <ListGroup as="ul">
                  <ListGroupItem as="li" className="instructions-padding">
                    <p>
                      1. To price a card, first follow the instructions in the Search & View section and navigate to the
                      Pricing Grid.
                    </p>
                  </ListGroupItem>
                  <ListGroupItem as="li" className="instructions-padding">
                    <p>
                      2. You can select multiple rows by clicking the first row, holding down the Shift key and clicking
                      on the last row. You can then view statistics about the row by clicking Math.
                    </p>
                    <Image src="/images/math.png" rounded fluid />
                  </ListGroupItem>
                  <ListGroupItem as="li" className="instructions-padding">
                    <p>3. Double click on a cell to edit it. Edited cells acquire a light blue background.</p>
                  </ListGroupItem>
                  <ListGroupItem as="li" className="instructions-padding">
                    <p>4. Some fields have popups – edit as needed.</p>
                    <Image src="/images/popup.png" rounded fluid />
                  </ListGroupItem>
                  <ListGroupItem as="li" className="instructions-padding">
                    <p>5. Press the Enter key to queue your changes.</p>
                  </ListGroupItem>
                  <ListGroupItem as="li" className="instructions-padding">
                    <p>
                      6. Clicking "Match Players" will attempt to convert the names in the Player Names column to links
                      to PGS players.
                    </p>
                    <Image src="/images/match_players.png" rounded fluid />
                  </ListGroupItem>
                  <ListGroupItem as="li" className="instructions-padding">
                    <p>
                      7. Changes will not be saved on Foundry until you click "Save Changes" and wait for all the
                      blue-highlighted cells to lose their highlight.
                    </p>
                  </ListGroupItem>
                </ListGroup>
              </AccordionBody>
            </AccordionItem>
            <AccordionItem eventKey="3">
              <AccordionHeader>Validate Marketplace Data</AccordionHeader>
              <AccordionBody>
                <ListGroup as="ul">
                  <ListGroupItem as="li" className="instructions-padding">
                    <p>
                      1. To use the eBay Parser Validation Feature, first choose the sport/non-sport category from the
                      dropdown menu.
                    </p>
                  </ListGroupItem>
                  <ListGroupItem as="li" className="instructions-padding">
                    <p>
                      2. If desired, to the right of the dropdown menu, enter your desired start and end date and price
                      ranges to filter results.
                    </p>
                    <Image src="/images/parser_demo.png" rounded fluid />
                  </ListGroupItem>
                  <ListGroupItem as="li" className="instructions-padding">
                    <p>
                      3. A list of matches will display below and you will have the option to <strong>Approve</strong>,{' '}
                      <strong>Reject</strong>, or <strong>Edit</strong> cards.
                    </p>
                    <p>Click Approve or Reject to approve or reject a match.</p>
                    <p>
                      To edit, click on the Edit button. In the following popup, you can select a new match, search
                      against eBay strings to find a match that's not suggested, and/or update the grader and grade /
                      raw status. When you have selected a correct match and grade configuration, click the "Save
                      Changes" button to save your changes.
                    </p>
                    <Image src="/images/parser_edit_demo.png" rounded fluid />
                  </ListGroupItem>
                </ListGroup>
              </AccordionBody>
            </AccordionItem>
            <AccordionItem eventKey="4">
              <AccordionHeader>Generate Market Reports</AccordionHeader>
              <AccordionBody>
                <p>
                  The column on the left-hand side displays two report options: <strong>Market Tracking Report</strong>{' '}
                  and <strong>Player Percentage Report</strong>.
                </p>
                <p>
                  Should you want to run a <strong>Market Tracking Report:</strong>
                </p>
                <ListGroup as="ul">
                  <ListGroupItem as="li" className="instructions-padding">
                    <p>1. Select the desired attribute category from the query dropdown menu.</p>
                  </ListGroupItem>
                  <ListGroupItem as="li" className="instructions-padding">
                    <p>
                      2. Type the search term you wish to associate with the attribute into the search bar above the
                      dropdown menu.
                    </p>
                  </ListGroupItem>
                  <ListGroupItem as="li" className="instructions-padding">
                    <p>
                      3. Use the toggle button to include or exclude the query parameter from your market report, just
                      like in Intersection search. Click "Add to Query" to add to the query.
                    </p>
                    <Image src="/images/market_report_search.png" rounded fluid />
                    <p>To remove a query, simply click the x on the query term to delete it from your report query.</p>
                  </ListGroupItem>
                  <ListGroupItem as="li" className="instructions-padding">
                    <p>4. Click "Search for Intersection" to submit your market report query parameters.</p>
                  </ListGroupItem>
                  <ListGroupItem as="li" className="instructions-padding">
                    <p>
                      5. The page will then begin acquiring results. It will accumulate more results as the query
                      searches over the relevant PGS data. At any time, if the number of results acquired is sufficient
                      for your purposes, click Generate Market Report to download a printable HTML document.
                    </p>
                    <Image src="/images/market_report_results.png" rounded fluid />
                  </ListGroupItem>
                </ListGroup>
                <br />
                <p>
                  Should you want to run a <strong>Player Percentage Report:</strong>
                </p>
                <ListGroup as="ul">
                  <ListGroupItem as="li" className="instructions-padding">
                    <p>1. Enter sport, start year and end year for the report, and click Submit.</p>
                    <Image src="/images/ppr.png" rounded fluid />
                  </ListGroupItem>
                  <ListGroupItem as="li" className="instructions-padding">
                    <p>
                      2. The system will begin computing results. When enough results have been computed for your
                      purposes, click Download Report to receive a spreadsheet file.
                    </p>
                    <Image src="/images/ppr_download.png" rounded fluid />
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
