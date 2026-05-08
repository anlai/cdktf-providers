# CDKTF Compiler

Project template to compile Terraform providers into CDKTF providers.

This works by using the CDKTF Get command, which generates the provider into Typescript classes.  Which can then be taken and dropped into an NPM package.

## Building a Provider

Add a new provider into [cdktf.json](./cdktf-app/cdktf.json), in the `terraformProviders` property.

In the `dktf-app` folder, execute `npm run get`, this will generate the Typescript files.  You'll find it in the `.gen/providers` folder.

## Creating an NPM Package

1. Create a new folder in the `packages` folder
2. Execute `npm init`
3. Create a `lib` folder in your new folder, and copy all the contents from the `.gen/providers` folder specific to your package.

Use an existing package for starting point on scripts and dependencies for the package.json.

Use the following commands to generate an npm package.

```
npm run build
npm pack
```

You should now see a tgz tarball in the folder.

## Dev Environment

A dockerfile is provided which can be used to setup an environment with all dependencies to run the compiler.

There are scripts to help:
- start.sh: build and start the docker image
- stop.sh: stop the docker image
- connect.sh: connect to the docker image shell