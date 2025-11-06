import React, { createContext, useContext, useMemo, useReducer, useEffect } from "react";

const API = process.env.REACT_APP_API_URL; // http://localhost:5001

// Start empty; we’ll bootstrap from API
const initialGates = [];

const GateStateCtx = createContext(null);
const GateDispatchCtx = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case "__BOOTSTRAP__":
      return action.payload;

    case "ASSIGN_GATE": {
      const { gateId, flight } = action;
      return state.map(g => g.id.toUpperCase() === gateId.toUpperCase()
        ? { ...g, status: "Occupied", flight: flight.toUpperCase() }
        : g
      );
    }

    case "RELEASE_GATE": {
      const { gateId } = action;
      return state.map(g => g.id.toUpperCase() === gateId.toUpperCase()
        ? { ...g, status: "Available", flight: "-" }
        : g
      );
    }

    case "RELEASE_BY_FLIGHT": {
      const { flight } = action;
      return state.map(g => (g.flight?.toUpperCase() === flight.toUpperCase())
        ? { ...g, status: "Available", flight: "-" }
        : g
      );
    }

    default: return state;
  }
}

export function GateProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialGates);

  // Bootstrap from backend once
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API}/api/gates`);
        const data = await res.json();
        dispatch({ type: "__BOOTSTRAP__", payload: data });
      } catch (e) {
        console.error("Failed to load gates from API", e);
      }
    })();
  }, []);

  const api = useMemo(() => {
    const assignGate = async (gateId, flight) => {
      try {
        await fetch(`${API}/api/gates/${gateId}/assign`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ flight })
        });
      } catch (e) { console.warn(e); }
      dispatch({ type: "ASSIGN_GATE", gateId, flight });
    };

    const releaseGate = async (gateId) => {
      try { await fetch(`${API}/api/gates/${gateId}/release`, { method: "PATCH" }); }
      catch (e) { console.warn(e); }
      dispatch({ type: "RELEASE_GATE", gateId });
    };

    const releaseByFlight = async (flight) => {
      try { await fetch(`${API}/api/gates/releaseByFlight/${flight}`, { method: "PATCH" }); }
      catch (e) { console.warn(e); }
      dispatch({ type: "RELEASE_BY_FLIGHT", flight });
    };

    const gateForFlight = (flight) => state.find(g => g.flight?.toUpperCase() === flight.toUpperCase());

    return { gates: state, assignGate, releaseGate, releaseByFlight, gateForFlight };
  }, [state]);

  return (
    <GateStateCtx.Provider value={state}>
      <GateDispatchCtx.Provider value={api}>{children}</GateDispatchCtx.Provider>
    </GateStateCtx.Provider>
  );
}

export function useGates() {
  const state = useContext(GateStateCtx);
  const api = useContext(GateDispatchCtx);
  if (state == null || api == null) throw new Error("useGates must be used within GateProvider");
  return api; // { gates, assignGate, releaseGate, releaseByFlight, gateForFlight }
}
