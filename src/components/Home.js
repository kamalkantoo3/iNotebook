
import Nnotes from './Nnotes';

export const Home = (props) => {
 const {showAlert}=props
  return (
    <div>
      <Nnotes showAlert={showAlert} />
    </div>
  );
};

export default Home;
