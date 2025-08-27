declare module '@react-navigation/native' {
  export interface NavigationProp<ParamList> {
    navigate<RouteName extends keyof ParamList>(
      name: RouteName,
      params?: ParamList[RouteName]
    ): void;
  }
} 