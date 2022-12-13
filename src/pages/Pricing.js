import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Container, Row, Col, Button, Collapse, Fade, Badge } from 'react-bootstrap';
import produce from 'immer';
import SetSearch from '../components/SetSearch';
import IntersectionSearch from '../components/IntersectionSearch';
import PricingGrid from '../components/PricingGrid';
import SetInfo from '../components/SetInfo';
import SetResults from '../components/SetResults';
import Select from 'react-select';
import * as API from '../services/API';
import { useContext } from 'react';
import { TokenContext } from '../AppRouter';
import {
  initSetInputValues,
  altColumnHeaderOrders,
  columnHeaderOrders,
  columnHeaders,
  comparators,
  columnsToFilterBy,
  hideSelectOptions,
  getSavedHideOptions,
  defaultHeadersToHide,
  altDefaultHeadersToHide,
  itemIdIndex,
  saveHideOptions,
  playerNameColumnIndex,
  editableFuncs,
} from './Pricing.data';
import { IoIosArrowForward, IoIosArrowDown } from 'react-icons/io';
import PlayerSearchModal from '../components/PlayerSearchModal';
import TeamSearchModal from '../components/TeamSearchModal';
import Loading from '../components/Loading';
import PricingMathModal from '../components/PricingMathModal';

const Pricing = () => {
  const oauthToken = useContext(TokenContext);

  // Set vs Intersection search
  const [searchType, setSearchType] = useState('set');
  const searchTypeRef = useRef();
  searchTypeRef.type = searchType;

  const [hideToggleHover, sethideToggleHover] = useState(false);
  const [deletingRows, setDeletingRows] = useState(false);

  // SetInfo values
  const [cardsetInputValues, setCardsetInputValues] = useState(initSetInputValues);
  // Determines whether to display table or set info for set
  const [setContentView, setSetContentView] = useState('set-info');
  // Boolean for whether there is a selected set
  const [setSelected, setSetSelected] = useState(false);

  // Set Results Table data
  const [setResultsData, setSetResultsData] = useState([]);

  // Intersection Query Terms
  const [intersectionTerms, setIntersectionTerms] = useState([]);

  // True/False Query Active (ie set name, year, category OR intersection terms locked in)
  const [queryActive, setQueryActive] = useState(false);

  // whether to minimize Set Results list
  const [hideSetResults, setHideSetResults] = useState(false);

  // Boolean to show/hide player/team modal
  const [showPlayerModal, setShowPlayerModal] = useState(false);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [showMathModal, setShowMathModal] = useState(false);
  const [playerToEdit, setPlayerToEdit] = useState();
  const [teamToEdit, setTeamToEdit] = useState();
  const [mathData, setMathData] = useState([]);

  const rowNodeRef = useRef();
  const gridRef = useRef();
  let rowRef = useRef();
  // is there an intersection API call in progress
  const [pendingIntersection, setPendingIntersection] = useState(false);
  // is there a set search API call in progress
  const [pendingSetSearch, setPendingSetSearch] = useState(false);
  // is there a set retrieval API call in progress
  const [pendingSetRetrieval, setPendingSetRetrieval] = useState(false);
  const [savingChanges, setSavingChanges] = useState(false);

  // Tables states
  // TODO: Retrieve card data in as a result of queries
  const [tableData, setTableData] = useState([]);
  const [tableDataRecieved, setTableDataRecieved] = useState(false);
  const [tableChanges, setTableChanges] = useState({});
  const [hideOptions, setHideOptions] = useState(getSavedHideOptions);

  // Table changes (structure: { [field]: { [rowIndex]: "changedValue" }})
  const [unSavedChanges, setUnsavedChanges] = useState({});

  // Change Handlers
  const handleCardsetInputChange = (name, value, add = true) => {
    if (name === 'setFlags') {
      if (add === true) {
        setCardsetInputValues((currentValues) => {
          let alreadyContainsValue = currentValues[name].split('; ').includes(value);
          return {
            ...currentValues,
            [name]: `${currentValues[name]}${currentValues[name].length && !alreadyContainsValue ? '; ' : ''}${
              alreadyContainsValue ? '' : value
            }`,
          };
        });
      } else {
        setCardsetInputValues((currentValues) => {
          return {
            ...currentValues,
            [name]: `${removeItemFromStaticGroup(currentValues[name], value)}`,
          };
        });
      }
    } else {
      setCardsetInputValues({
        ...cardsetInputValues,
        [name]: value,
      });
    }
  };
  const removeItemFromStaticGroup = (staticGroupString, valueToRemove) => {
    const toArray = staticGroupString.split('; ');
    const index = toArray.indexOf(valueToRemove);
    if (index > -1) {
      toArray.splice(index, 1);
    }
    return toArray.join('; ');
  };
  const handleTableChange = (data, changes) => {
    let tempObj = JSON.parse(JSON.stringify(tableChanges));
    changes?.forEach(([row, prop, oldValue, newValue]) => {
      if (!tempObj[row]) {
        tempObj[row] = {};
      }
      tempObj[row][prop] = newValue;
    });
    setTableChanges(tempObj);
    setTableData(data);
  };

  const handleSaveChangesClick = () => {
    setSavingChanges(true);

    API.editAllItemInfoStrings(oauthToken, unSavedChanges, tableData)
      .then((res) => {
        if (res.length) {
          alert(`Falures: ${res.map((re) => `Failure ${re}`)}`);
          return;
        }

        setTableData(
          produce((draft) => {
            // Copy `unSavedChanges` to `tableData`
            for (const [itemId, changes] of Object.entries(unSavedChanges)) {
              const rowIndex = draft.findIndex((r) => r[itemIdIndex] === itemId);

              for (const [key, value] of Object.entries(changes)) {
                const colIndex = columnHeaders.indexOf(key);

                if (colIndex >= 0) {
                  draft[rowIndex][colIndex] = key === 'percentage' ? value.changedValue : value;
                }
              }
            }
          })
        );
        setUnsavedChanges({});
      })
      .finally(() => setSavingChanges(false));
  };

  const handleHideOptionsChange = (value) => {
    setHideOptions(value);
    saveHideOptions(value);
  };

  const handleChangeSearchType = (value) => {
    setTableData([]);
    setSetSelected(false);
    setCardsetInputValues(initSetInputValues);
    setUnsavedChanges({});
    setSearchType(value);
    setQueryActive(false);
  };

  // Submit handlers
  async function handleIntersectQuerySubmit(e) {
    e.preventDefault();
    if (!intersectionTerms.length) return;
    if (!queryActive) {
      setTableData([]);
      setPendingIntersection(true);
      API.intersectionSearchDriver(oauthToken, 0, intersectionTerms)
        .then((res) => {
          setTableData(res);
          let previousLegacyId = +res[res.length - 1][16];
          if (res.length === 5000) {
            API.intersectionPagination(oauthToken, previousLegacyId, intersectionTerms).then((res) => {
              if (searchTypeRef.type === 'intersection') {
                console.log(searchTypeRef.type);
                setTableData((currentData) => [...currentData, ...res]);
              }
              setPendingIntersection(false);
            });
          } else {
            setPendingIntersection(false);
          }
        })
        .catch((error) => {
          console.error('ERROR:', error);
          alert('Call Failed! ' + error);
          setPendingIntersection(false);
        });
    } else {
      // setTableData('');
    }
    setQueryActive(!queryActive);
  }

  async function handleSave(e) {
    e.preventDefault();
    alert('Save now');
  }

  const hiddenHeaders = React.useMemo(
    () => [...(setSelected ? defaultHeadersToHide : altDefaultHeadersToHide), ...hideOptions.map((opt) => opt.value)],
    [setSelected, hideOptions]
  );

  const handleContentViewChange = (event) => {
    setSetContentView(event.target.value);
  };

  const onCellDoubleClicked = useCallback((params) => {
    const field = params.colDef.field;
    if (field === 'playerName') {
      rowNodeRef.current = params.node;
      setShowPlayerModal(true);
      setPlayerToEdit({
        rowIndex: params.rowIndex,
        value: params.value,
        itemId: params.data.itemId,
      });
    } else if (field === 'teamName') {
      rowNodeRef.current = params.node;

      setShowTeamModal(true);
      setTeamToEdit({
        rowIndex: params.rowIndex,
        value: params.value,
        itemId: params.data.itemId,
      });
    }
  }, []);

  const onSelectionChanged = useCallback((rowNodes) => {
    setMathData(rowNodes.map((node) => node.data));
  }, []);

  const handleSelectTeam = useCallback(
    (team) => {
      if (!teamToEdit || teamToEdit.value === team) return;

      if (rowNodeRef.current) {
        rowNodeRef.current.setData({
          ...rowNodeRef.current.data,
          teamName: team,
        });
      }

      setUnsavedChanges(
        produce((draft) => {
          if (!draft[teamToEdit.itemId]) {
            draft[teamToEdit.itemId] = {};
          }
          draft[teamToEdit.itemId]['teamName'] = team;
        })
      );
    },
    [teamToEdit]
  );

  const handleSelectPlayer = useCallback(
    (player) => {
      if (!playerToEdit || playerToEdit.value === player) return;

      if (rowNodeRef.current) {
        rowNodeRef.current.setData({
          ...rowNodeRef.current.data,
          playerName: player,
        });
      }
      setUnsavedChanges(
        produce((draft) => {
          if (!draft[playerToEdit.itemId]) {
            draft[playerToEdit.itemId] = {};
          }
          draft[playerToEdit.itemId]['playerName'] = player;
        })
      );
    },
    [playerToEdit]
  );

  useEffect(() => {
    setUnsavedChanges({});
  }, [tableData]);

  const onBtForEachNodeAfterFilterAndSort = useCallback(() => {
    gridRef.current.api.forEachNodeAfterFilterAndSort(playerMatch);
  }, []);

  const playerMatch = async (node, index) => {
    await API.playerMatch(oauthToken, node.data.defaultDescription).then((res) => {
      rowRef.current = node;
      rowRef.current.setData({
        ...rowRef.current.data,
        playerName: res.executionResult.success.returnValue.flat().join('; '),
      });
      setUnsavedChanges(
        produce((draft) => {
          if (!draft[node.data.itemId]) {
            draft[node.data.itemId] = {};
          }
          draft[node.data.itemId]['playerName'] = res.executionResult.success.returnValue.flat().join('; ');
        })
      );
    });
  };

  const deleteRows = useCallback(() => {
    setDeletingRows(true);
    const selectedRows = gridRef.current.api.getSelectedRows();
    const selectedNodes = gridRef.current.api.getSelectedNodes();
    const selectedData = selectedNodes.map((node) => node.data);
    const selectedIds = selectedData.map((data) => data.itemId);
    const deletePromise = API.deleteItems(oauthToken, selectedIds);
    gridRef.current.api.applyTransaction({
      remove: selectedRows,
    });
    setUnsavedChanges(
      produce((draft) => {
        selectedIds.forEach((id) => {
          delete draft[id];
        });
      })
    );
    deletePromise.then(() => {
      setDeletingRows(false);
      gridRef.current.api.deselectAll();
      setTableData((currentData) => currentData.filter((data) => !selectedIds.includes(data.itemId)));
    });
  }, []);

  let pricingGrid = (
    <PricingGrid
      data={tableData}
      editableFuncs={editableFuncs}
      comparators={comparators}
      columnHeaders={columnHeaders}
      columnHeaderOrders={setSelected ? columnHeaderOrders : altColumnHeaderOrders}
      hiddenHeaders={hiddenHeaders}
      columnsToFilterBy={columnsToFilterBy}
      loading={pendingIntersection}
      unSavedChanges={unSavedChanges}
      setUnsavedChanges={setUnsavedChanges}
      setSelected={setSelected}
      onCellDoubleClicked={onCellDoubleClicked}
      onSelectionChanged={onSelectionChanged}
      fillable
      ref={gridRef}
    />
  );

  let queryContent = null;
  const hasUnsavedChanges = Object.keys(unSavedChanges).length > 0;
  if (searchType === 'set') {
    queryContent = queryActive ? (
      <>
        <Row className="mt-3">
          <div className="d-flex flex-row align-items-center mb-2">
            <h5 className="m-0">Results</h5>
            <Badge
              pill
              bg={hideSetResults ? 'info' : 'secondary'}
              className="mx-2 ps-3 hideBadge"
              onClick={() => setHideSetResults(!hideSetResults)}
            >
              {hideSetResults ? (
                <>
                  Show <IoIosArrowForward className="text-light" size={20} />{' '}
                </>
              ) : (
                <>
                  Hide <IoIosArrowDown className="text-light" size={20} />
                </>
              )}
            </Badge>
            <span
              className="badge badge-pill badge-secondary"
              onMouseEnter={() => {
                sethideToggleHover(true);
              }}
              onMouseLeave={() => {
                sethideToggleHover(false);
              }}
            ></span>
            {cardsetInputValues.setName && (
              <>
                {' '}
                / <h5 className="m-0 mx-2">{cardsetInputValues.setName}</h5>
              </>
            )}
          </div>
        </Row>
        <Row>
          <Col md={3} className={hideSetResults ? 'd-none' : ''}>
            <SetResults
              toggleSetSelected={setSetSelected}
              inputValues={cardsetInputValues}
              setPendingSetRetrieval={setPendingSetRetrieval}
              pendingSetSearch={pendingSetSearch}
              pendingSetRetrieval={pendingSetRetrieval}
              setTableDataRecieved={setTableDataRecieved}
              setInputValues={setCardsetInputValues}
              data={setResultsData}
              setTableData={setTableData}
              className={!tableDataRecieved ? 'w-50' : ''}
            ></SetResults>
          </Col>
          {cardsetInputValues.setName && !pendingSetRetrieval ? (
            <Col md={hideSetResults ? 12 : 9}>
              <div className="bg-light border rounded p-3" style={{ minHeight: '60vh' }}>
                <Row>
                  <Col>
                    <div
                      className="btn-group btn-group-toggle"
                      data-toggle="buttons"
                      onChange={handleContentViewChange}
                    >
                      <label className={'btn btn-outline-secondary ' + (setContentView === 'set-info' ? 'active' : '')}>
                        <input
                          className="tabs"
                          type="radio"
                          name="setContentView"
                          value="set-info"
                          defaultChecked={setContentView === 'set-info'}
                        />{' '}
                        Set Info
                      </label>
                      <label
                        className={'btn btn-outline-secondary ' + (setContentView === 'pricing-grid' ? 'active' : '')}
                      >
                        <input
                          className="tabs"
                          type="radio"
                          name="setContentView"
                          value="pricing-grid"
                          defaultChecked={setContentView === 'pricing-grid'}
                        />{' '}
                        Pricing Grid
                      </label>
                    </div>
                  </Col>
                  <Col>
                    <h4 className="text-center">{cardsetInputValues.setName}</h4>
                  </Col>
                  {mathData?.length > 0 ? (
                    <Col>
                      <Button
                        variant="info"
                        onClick={() => setShowMathModal(true)}
                        className="float-right text-white mx-1"
                      >
                        Math
                      </Button>
                    </Col>
                  ) : null}
                  {setContentView === 'pricing-grid' && hasUnsavedChanges ? (
                    <Col>
                      <Button
                        variant="info"
                        onClick={handleSaveChangesClick}
                        disabled={savingChanges}
                        className="float-right text-white mx-1"
                      >
                        Save Changes
                      </Button>
                    </Col>
                  ) : null}
                  {setContentView === 'pricing-grid' ? (
                    <Col>
                      {deletingRows ? (
                        <Loading />
                      ) : (
                        <Button
                          variant="danger"
                          onDoubleClick={deleteRows}
                          className="float-right text-white"
                          disabled={deletingRows}
                        >
                          Delete Items
                        </Button>
                      )}
                      <Button
                        variant="info"
                        onClick={onBtForEachNodeAfterFilterAndSort}
                        className="float-right text-white"
                      >
                        Match Players
                      </Button>
                    </Col>
                  ) : null}
                </Row>
                <Row>
                  {setContentView === 'pricing-grid' ? (
                    <Select
                      isMulti
                      value={hideOptions}
                      onChange={(e) => handleHideOptionsChange(e)}
                      name="hiddenHeaders"
                      placeholder="Select column headers to hide..."
                      options={hideSelectOptions}
                      className="basic-multi-select my-2"
                      classNamePrefix="select"
                    />
                  ) : null}
                </Row>
                <Collapse in={queryActive}>
                  <Fade in={queryActive}>
                    {
                      {
                        'set-info': (
                          <SetInfo
                            inputValues={cardsetInputValues}
                            handleInputChange={handleCardsetInputChange}
                            headerlineCards={tableDataRecieved ? tableData.filter((row) => row[3] === '') : []}
                          ></SetInfo>
                        ),
                        'pricing-grid': pricingGrid,
                      }[setContentView]
                    }
                  </Fade>
                </Collapse>
              </div>
            </Col>
          ) : null}
        </Row>
      </>
    ) : null;
  } else if (searchType === 'intersection') {
    queryContent = (
      <div className="bg-light border rounded p-3 mt-3">
        <Row className="m-0 p-0 d-flex flex-grow-1">{pricingGrid}</Row>
      </div>
    );
  } else {
    alert('Invalid searchType');
    console.error('Invalid searchType');
  }

  const handleSearchTypeChange = (event) => {
    handleChangeSearchType(event.target.value);
  };

  return (
    <>
      <Container className="pt-2" fluid>
        <Col className="px-4">
          <Row>
            <div className="d-flex align-items-center justify-content-start">
              <h4 className="my-2 ts-1">Search</h4>
              <div className="btn-group btn-group-toggle mx-4" data-toggle="buttons" onChange={handleSearchTypeChange}>
                <label className={'btn btn-outline-secondary ' + (searchType === 'set' ? 'active' : '')}>
                  <input
                    className="tabs"
                    type="radio"
                    name="searchType"
                    value="set"
                    defaultChecked={searchType === 'set'}
                  />{' '}
                  Set
                </label>
                <label className={'btn btn-outline-secondary ' + (searchType === 'intersection' ? 'active' : '')}>
                  <input
                    className="tabs"
                    type="radio"
                    name="searchType"
                    value="intersection"
                    defaultChecked={searchType === 'intersection'}
                  />{' '}
                  Intersection
                </label>
              </div>
              {queryActive && (
                <small className="text-muted">
                  {searchType === 'set' ? setResultsData.length : tableData.length} Result(s)
                </small>
              )}
            </div>
          </Row>

          <PlayerSearchModal
            show={showPlayerModal}
            onOk={handleSelectPlayer}
            value={playerToEdit?.value}
            setShow={setShowPlayerModal}
          />

          <PricingMathModal show={showMathModal} setShow={setShowMathModal} data={mathData} />

          <TeamSearchModal
            show={showTeamModal}
            onOk={handleSelectTeam}
            value={teamToEdit?.value}
            setShow={setShowTeamModal}
          />

          <Row className={(searchType === 'set' ? '' : 'd-none') + ' mt-3'}>
            <Col>
              <SetSearch
                setSetResultsData={setSetResultsData}
                queryActive={queryActive}
                setQueryActive={setQueryActive}
                setHideSetResults={setHideSetResults}
                setPendingSetSearch={setPendingSetSearch}
              ></SetSearch>
            </Col>
          </Row>
          <Row className={(searchType === 'intersection' ? '' : 'd-none') + ' mt-3'}>
            <Col>
              <IntersectionSearch
                intersectionTerms={intersectionTerms}
                setIntersectionTerms={setIntersectionTerms}
                queryActive={queryActive}
                handleQuerySubmit={handleIntersectQuerySubmit}
                pendingIntersection={pendingIntersection}
                width="full"
                hasUnsavedChanges={hasUnsavedChanges}
                handleSaveChangesClick={handleSaveChangesClick}
                savingChanges={savingChanges}
              ></IntersectionSearch>
            </Col>
          </Row>
          {queryContent}
        </Col>
      </Container>
    </>
  );
};

export default Pricing;
