# Details

Consider the following React component:

```jsx
const Details = (props) => {
  const [isVisible, setIsVisible] = useState(props.visible);

  const onClickHandle = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div>
      <p onClick={onClickHandle}>Show/Hide details</p>
      {isVisible ? <p>{props.text}</p> : null}
    </div>
  );
};
```

Select all the true statements.

_(Select all acceptable answers.)_

- [ ] Clicking the paragraph that displays `props.text` will hide/show details.

- [ ] If the component is rendered as:

  ```jsx
  <Details text="Details!" />
  ```

  the details will not be visible after the initial render.

- [ ] Clicking the "Show/Hide details" will neither show nor hide the details.

- [ ] If the component is rendered as:

  ```jsx
  <Details visible={true} text="Details!" />
  ```

  the details will be visible after rendering.
