import React,{useState} from 'react';
import './Components.css';


function TextForm(props) {
  const[text,setText] = useState('');

  
  const handleUpperClick = () =>{
    setText(text.toUpperCase());
    props.showAlert('Converted to uppercase!', 'success');

  }
    const handleLowerClick = () =>{
    setText(text.toLowerCase());
     props.showAlert('Converted to lowercase!', 'success');

  }


  
  const handleClearClick = () =>{
    setText('');
     props.showAlert('Text cleared!', 'success');

  }

  

  const handleOnChange=(event)=>{
    setText(event.target.value)
  }

  const handleCopy = () => {
   
  document.getSelection().removeAllRanges();
  navigator.clipboard.writeText(text);

   props.showAlert('Text copied!', 'success');


}

  

  return (
    <>
      <div className="container"  style={{color: props.mode==='light'?'black':'white'}}>
        <h1>{props.heading}</h1>
        <div className="mb-3">
          <textarea
            className="form-control"
            id="myBox"
            rows="8"
            value={text}
            onChange={handleOnChange}
            style = {{backgroundColor:props.mode==='light'?'white':'#122F5D', color:props.mode==='light'?'black':'white'}}
          
          
            
          ></textarea>
        </div>
        <div className="buttons">
          <button disabled={text.length===0} className="btn btn-primary  mx-3 my-1" onClick={handleUpperClick}>
            Convert to Uppercase
          </button>
          <button disabled={text.length===0} className="btn btn-primary " onClick={handleLowerClick}>
            Convert to Lowercase
          </button>
           <button disabled={text.length===0} className="btn btn-primary mx-3 my-1" onClick={handleClearClick}>
            Clear Text
          </button>
           <button disabled={text.length===0} className="btn btn-primary " onClick={handleCopy}>
            Copy Text
          </button>
        </div>
      </div>
      <div className="container my-3"  style={{color: props.mode==='light'?'black':'white'}}>
        <h1>Your text summary</h1>
        <p>{text.split(/\s+/).filter((element)=>{return element.length!==0}).length} words and {text.length} characters</p>
        <p>{0.008 * text.split(' ').filter((element)=>{return element.length!==0}).length } Minutes read</p>
        <h2>Preview</h2>
        <p>{text.length > 0 ? text : 'Nothing to preview...'}</p>
      </div>
    </>
  );
}

export default TextForm;
