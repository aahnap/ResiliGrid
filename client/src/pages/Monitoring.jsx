import { useEffect, useState } from 'react';

import {
  BatteryCharging,
  Sun,
  Zap,
  Activity,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Radio
} from 'lucide-react';

import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend
} from 'recharts';

import {
  getMonitoring,
  refreshTelemetry
} from '../services/api';

import './Monitoring.css';

export default function Monitoring() {
  const [data, setData] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState('');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let timer;

    const loadData = async (refresh = false) => {
      try {
        const result = refresh
          ? await refreshTelemetry()
          : await getMonitoring();

        if (cancelled) return;

        setData(result);
        setError('');

        setHistory((previous) => [
          ...previous.slice(-19),
          {
            time: new Date(
              result.timestamp
            ).toLocaleTimeString(),
            generation:
              result.summary.totalGenerationKW,
            consumption:
              result.summary.totalConsumptionKW
          }
        ]);
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled && autoRefresh) {
          timer = setTimeout(
            () => loadData(true),
            10000
          );
        }
      }
    };

    loadData(refreshKey > 0);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [autoRefresh, refreshKey]);

  const refreshNow = () => {
    setRefreshKey((previous) => previous + 1);
  };

  if (!data) {
    return (
      <div className="monitoring-panel">
        <h2>Infrastructure Monitoring</h2>
        <p>{error || 'Loading infrastructure data...'}</p>

        {error && (
          <button
            className="monitoring-button"
            onClick={refreshNow}
          >
            Retry
          </button>
        )}
      </div>
    );
  }

  const { summary, assets, alerts } = data;

  const cards = [
    {
      title: 'Battery Charge',
      value: summary.averageBatteryPercentage === null
        ? 'N/A'
        : `${summary.averageBatteryPercentage}%`,
      icon: BatteryCharging,
      color: 'green',
      description: 'Average operational battery charge'
    },
    {
      title: 'Solar Generation',
      value: `${summary.totalGenerationKW} kW`,
      icon: Sun,
      color: 'orange',
      description: 'Current simulated power output'
    },
    {
      title: 'Power Consumption',
      value: `${summary.totalConsumptionKW} kW`,
      icon: Zap,
      color: 'blue',
      description: 'Current monitored demand'
    },
    {
      title: 'Operational Assets',
      value:
        `${summary.operationalAssets} / ${summary.totalAssets}`,
      icon: Activity,
      color: 'purple',
      description:
        `${summary.unavailableAssets} unavailable asset(s)`
    }
  ];

  return (
    <div className="monitoring-page">
      <div className="monitoring-header">
        <div>
          <h2>Infrastructure Monitoring</h2>
          <p>
            Monitor energy generation, battery charge
            and equipment availability.
          </p>
        </div>

        <button
          className="monitoring-button"
          onClick={refreshNow}
        >
          <RefreshCw size={17} />
          Refresh readings
        </button>
      </div>

      <div className="simulation-banner">
        <Radio size={20} />
        <div>
          <strong>Simulation Mode</strong>
          <p>
            Demonstration readings only.
            Not connected to physical equipment.
          </p>
        </div>

        <label className="refresh-toggle">
          <input
            type="checkbox"
            checked={autoRefresh}
            onChange={(event) =>
              setAutoRefresh(event.target.checked)
            }
          />
          Auto-refresh (10s)
        </label>
      </div>

      {error && (
        <div className="monitoring-error">
          {error}
        </div>
      )}

      <div className="monitoring-grid">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              className="monitoring-stat"
              key={card.title}
            >
              <div
                className={`monitoring-icon ${card.color}`}
              >
                <Icon size={23} />
              </div>

              <p>{card.title}</p>
              <h2>{card.value}</h2>
              <small>{card.description}</small>
            </div>
          );
        })}
      </div>

      <div className="monitoring-panel">
        <h3>Energy Generation vs Consumption</h3>

        <p className="monitoring-muted">
          Recent simulated power readings in kW
        </p>

        <div className="monitoring-chart">
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <LineChart data={history}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                dataKey="time"
                tick={{ fontSize: 11 }}
              />

              <YAxis unit=" kW" />

              <Tooltip />
              <Legend />

              <Line
                type="monotone"
                dataKey="generation"
                name="Solar Generation"
                stroke="#16a34a"
                strokeWidth={3}
              />

              <Line
                type="monotone"
                dataKey="consumption"
                name="Power Consumption"
                stroke="#2563eb"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="monitoring-panel">
        <h3>Infrastructure Asset Status</h3>

        <div className="monitoring-table-wrapper">
          <table className="monitoring-table">
            <thead>
              <tr>
                <th>Asset</th>
                <th>Location</th>
                <th>Type</th>
                <th>Status</th>
                <th>Capacity</th>
                <th>Generation</th>
                <th>Consumption</th>
                <th>Battery</th>
                <th>Temperature</th>
              </tr>
            </thead>

            <tbody>
              {assets.map((asset) => (
                <tr key={asset._id}>
                  <td>
                    <strong>{asset.name}</strong>
                  </td>

                  <td>{asset.location}</td>

                  <td className="capitalize">
                    {asset.assetType}
                  </td>

                  <td>
                    <span
                      className={
                        `asset-status ${asset.status}`
                      }
                    >
                      {asset.status}
                    </span>
                  </td>

                  <td>{asset.capacityKW} kW</td>

                  <td>
                    {asset.assetType === 'solar'
                      ? `${asset.generationKW} kW`
                      : '—'}
                  </td>

                  <td>
                    {['substation', 'distribution']
                      .includes(asset.assetType)
                      ? `${asset.consumptionKW} kW`
                      : '—'}
                  </td>

                  <td>
                    {asset.batteryPercentage === null
                      ? '—'
                      : `${asset.batteryPercentage}%`}
                  </td>

                  <td>
                    {asset.temperature === null
                      ? '—'
                      : `${asset.temperature} °C`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="monitoring-panel">
        <h3>Operational Alerts</h3>

        {alerts.length === 0 ? (
          <div className="monitoring-no-alerts">
            <CheckCircle size={20} />
            No operational alerts detected.
          </div>
        ) : (
          alerts.map((alert, index) => (
            <div
              key={`${alert.assetName}-${index}`}
              className={
                `monitoring-alert ${alert.severity}`
              }
            >
              <AlertTriangle size={21} />

              <div>
                <strong>{alert.assetName}</strong>
                <p>{alert.message}</p>
              </div>

              <span>{alert.severity}</span>
            </div>
          ))
        )}
      </div>

      <p className="monitoring-muted">
        Last retrieved:{' '}
        {new Date(data.timestamp).toLocaleString('en-IN')}
      </p>
    </div>
  );
}