provider "azurerm" {
  features {}
  subscription_id = "7b0a02df-610c-494c-9d32-e5883372662e"
}

resource "azurerm_resource_group" "capstone_rg" {
  name     = "capstone-rg"
  location = "canadacentral"
}

resource "azurerm_kubernetes_cluster" "capstone_aks" {
  name                = "capstone-aks"
  location            = azurerm_resource_group.capstone_rg.location
  resource_group_name = azurerm_resource_group.capstone_rg.name
  dns_prefix          = "capstoneaks"

  default_node_pool {
    name       = "default"
    node_count = 2
    vm_size    = "Standard_D2as_v4"
  }

  identity {
    type = "SystemAssigned"
  }
}

output "kube_config" {
  value     = azurerm_kubernetes_cluster.capstone_aks.kube_config_raw
  sensitive = true
} 

output "aks_name" {
  value = azurerm_kubernetes_cluster.capstone_aks.name
} 

output "resource_group" {
  value = azurerm_resource_group.capstone_rg.name
}
