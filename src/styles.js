import styled from 'styled-components';

export const Container = styled.div`
  width: 100%;
  height: 100vh;
  background-color: #CACACA;

  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Content = styled.div`
  background-color: #2f303aff; /* parte superior roxa */
  border-radius: 12px;
  padding: 10px;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 60px);
  grid-gap: 10px;
  background-color: #000000ff;
  justify-content: center;
  padding: 10px;
  border-radius: 5px;
`;
