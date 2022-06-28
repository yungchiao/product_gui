# Lab Product GUI

A set of GUI for all Lab products.

## Project Home

https://gitlab.com/cathay-lab-ui-team/product-gui


## Structure

- common: a collection of shared libraries or components.
- tumblebug: GUI or backend server module specific for Tumblebug.
- beaver
- ... 


```
┌───────────────┐               ┌───────────────┐                      
│    lab-ui     │          ┌────│   frontend    │                      
└─┬─────────────┘          │    └───────────────┘                      
  │                        │                                           
  │   ┌───────────────┐    │    ┌───────────────┐                      
  ├───│    common     │────┴────│    backend    │                      
  │   └───────────────┘         └───────────────┘     ┌───────────────┐
  │                                                ┌──│  Vue project  │
  │   ┌───────────────┐         ┌───────────────┐  │  └───────────────┘
  ├───│   tumblebug   │────┬────│   frontend    │──┤                   
  │   └───────────────┘    │    └───────────────┘  │  ┌───────────────┐
  │                        │                       └──│ Flask Project │
  │   ┌───────────────┐    │    ┌───────────────┐     └───────────────┘
  ├───│    beaver     │    └────│    backend    │──┐                   
  │   └───────────────┘         └───────────────┘  │                   
  │                                                │  ┌───────────────┐
  │   ┌───────────────┐                            └──│  Product API  │
  ├───│     whale     │                               └───────────────┘
  │   └───────────────┘                                                

```