import { useState } from "react";
import Alert from "./components/Alert";
import Button from "./components/Button";
import ListGroup from "./components/ListGroup";

function App() {
  const [alertVisible, setAlertVisibility] = useState(false);
  const [selectedValue, setSelectedValue] = useState("Test");

  let items = ["New York", "San Francisco", "Tokyo", "London", "Philippines"];
  const handleSelectItem = (item: string) => {
    setSelectedValue(item);
    console.log(item);
  };

  return (
    <div>
      {alertVisible && (
        <Alert onClose={() => setAlertVisibility(false)}>
          You selected <span>{selectedValue}</span>
        </Alert>
      )}
      <ListGroup
        items={items}
        heading="Location"
        onSelectItem={handleSelectItem}
      />
      <Button
        children="Click to show Alert"
        onClick={() => setAlertVisibility(true)}
      />
    </div>
  );
}

export default App;
