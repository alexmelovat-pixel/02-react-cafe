import styles from "./Notification.module.css";

export type NotificationProps = {
  message: string;
};

export function Notification({ message }: NotificationProps) {
  return <p className={styles.message}>{message}</p>;
}
