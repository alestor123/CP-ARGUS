import React from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { formatDate } from '../utils';

const styles = {
    selectedEventPanel: {
      borderTop: '1px solid rgba(96, 165, 250, 0.3)',
      backgroundColor: 'rgba(0, 0, 0, 0.4)',
      padding: '16px'
    },
    selectedEventHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '12px'
    },
    selectedEventTitle: {
      fontSize: '14px',
      fontWeight: 'bold',
      color: '#60A5FA'
    },
    selectedEventLink: {
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      fontSize: '10px',
      color: '#60A5FA',
      textDecoration: 'none',
      transition: 'color 0.3s ease'
    },
    selectedEventDetails: {
      fontSize: '10px'
    },
    detailRow: {
      marginBottom: '8px'
    },
    detailLabel: {
      color: '#9CA3AF'
    },
    detailValue: {
      marginLeft: '8px',
      color: 'white'
    },
}

const EventDetails = ({ event }) => {
  if (!event) return null;

  return (
    <div style={styles.selectedEventPanel}>
      <div style={styles.selectedEventHeader}>
        <h3 style={styles.selectedEventTitle}>SELECTED EVENT</h3>
        <a
          href={event.url}
          target="_blank"
          rel="noopener noreferrer"
          style={styles.selectedEventLink}
          className="selected-event-link"
        >
          <ExternalLink size={12} />
          <span>VIEW SOURCE</span>
        </a>
      </div>
      <div style={styles.selectedEventDetails}>
        <div style={styles.detailRow}>
          <span style={styles.detailLabel}>Author:</span>
          <span style={styles.detailValue}>{event.author || 'Unknown'}</span>
        </div>
        <div style={styles.detailRow}>
          <span style={styles.detailLabel}>Published:</span>
          <span style={styles.detailValue}>{formatDate(event.publishedAt)}</span>
        </div>
        <div style={styles.detailRow}>
          <span style={styles.detailLabel}>Location:</span>
          <span style={styles.detailValue}>
            {event.lat.toFixed(4)}, {event.long.toFixed(4)}
          </span>
        </div>
        <div style={styles.detailRow}>
          <a
            href={event.gmapLink}
            target="_blank"
            rel="noopener noreferrer"
            style={styles.selectedEventLink}
            className="selected-event-link"
          >
            <MapPin size={12} />
            <span>View on Maps</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;