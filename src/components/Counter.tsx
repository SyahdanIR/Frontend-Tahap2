type CounterProps = {
  count: number;
};

function Counter({count}: CounterProps) {
  return (
      <span>{count}</span>
  );
}

type AddedNotificationProps = {
  text: string;
};
export const AddedNotification = ({ text }: AddedNotificationProps) => {
  return (
    <div className="notification">
      <span>{text}</span>
    </div>
  );
};

export default Counter;