import { Component, memo, PureComponent } from 'react';

type IUser = {
  name: string;
  age: number;
};

type IProps = {
  user: IUser;
};

// functional component
// Тут я использовал memo для того чтобы компонент ререндерился только при изменении пропсов
const FirstComponent = memo(({ name, age }: IUser) => (
  <div>
    my name is {name}, my age is {age}
  </div>
));

// functional component
// Этот компонент является необязательным для выполнения задания, но продемонстрирует глубину знаний в React.
// Тут тоже самое что в предыдущем компоненте, но здесь я использовал функцию сравнения пропсов, потому что реакт сравниевает только поверхностно, а каждый обькт имеет свою ссылку
const SecondComponent = memo(
  ({ user: { name, age } }: IProps) => (
    <div>
      my name is {name}, my age is {age}
    </div>
  ),
  (oldProps, newProps) =>
    oldProps.user.name === newProps.user.name &&
    oldProps.user.age === newProps.user.age
);

// class component
// Тут просто используем PureComponent для того чтобы компонент ререндерился только при изменении пропсов
class ThirdComponent extends PureComponent<IUser> {
  render() {
    return (
      <div>
        my name is {this.props.name}, my age is {this.props.age}
      </div>
    );
  }
}

// class component
// Тут мы конкретно прописываем условия при котором компонент будет ререндериться через метод класса shouldComponentUpdate
export class FourthComponent extends Component<IProps> {
  shouldComponentUpdate(newProps: IProps) {
    return !(
      this.props.user.name === newProps.user.name &&
      this.props.user.age === newProps.user.age
    );
  }
  render() {
    console.log("FourthComponent has been updated");

    return (
      <div>
        my name is {this.props.user.name}, my age is {this.props.user.age}
      </div>
    );
  }
}

