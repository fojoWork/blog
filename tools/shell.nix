{ pkgs ? import <nixpkgs> {} }:

pkgs.mkShell {
  name = "python-venv-env";
  venvDir = "./.venv";

  buildInputs = [
    pkgs.python3
    pkgs.python3Packages.venvShellHook
    pkgs.python3Packages.pip
  ];
}

