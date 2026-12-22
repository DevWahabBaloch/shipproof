android {
  defaultConfig { applicationId = "com.example.leaky" }
  buildTypes {
    release { signingConfig = signingConfigs.getByName("debug") }
  }
}
